require("dotenv").config();


const config=require("./config");
const mongoose=require("mongoose");
const bcrypt=require("bcrypt");
const express=require("express");
const cors=require("cors")

const jwt=require("jsonwebtoken");

const fs=require("fs");
const path=require("path")

const User=require("./models/user.model");
const TravelStory=require("./models/travelStory.model");

const {authenticateToken} = require("./utilities"); 

const uploadPath = path.join(__dirname, "uploads");
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });


cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath);
}
mongoose.connect(config.connectionString)
.then(() => {
    console.log("MongoDB connected");
})
.catch((error) => {
    console.error("MongoDB connection failed:", error.message);
});



const app=express();

// const _dirname=path.resolve();
app.use(express.json());
app.use(cors());


//create account
app.post("/create-account",async(req,res)=> {
    const {fullName,email,password}=req.body;
    if (!fullName||!email||!password){
        return res.status(400).json({error:true,message:"All fields are required"});
    }

    const isUser=await User.findOne({email});
    if (isUser){
        return res.status(400).json({error:true,message:"User already exists"});
    }

    const hashedPassword=await bcrypt.hash(password,10);

    const user=new User({
        fullName,
        email,
        password:hashedPassword,
    });

    await user.save();

    const accessToken=jwt.sign(
        { userId:user._id},
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn:"72h",
        }
    );
    
    return res.status(201).json({
        error:false,
        user:{fullName:user.fullName,email:user.email},
        accessToken,
        message:"Registration Successful"
    });
}); 

//Login
app.post("/login",async(req,res)=>{
    const {email,password}=req.body;
    if (!email||!password){
        return res.status(400).json({message:"Email and password are required"});      
    }
    const user=await User.findOne({email});
    if (!user){
        return res.status(400).json({message:"User not found"})
    }
    const isPasswordValid=await bcrypt.compare(password,user.password);
    if (!isPasswordValid){
        return res.status(400).json({message:"Invalid Credentials"});
    }

    const accessToken =jwt.sign(
        {userId:user._id},
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn:"72h",
        }
    );

    return res.json({
        error:false,
        message:"Login Successful",
        user:{fullName:user.fullName,email:user.email},
        accessToken,
    });

});

//Get User
app.get("/get-user",authenticateToken,async(req,res)=>{
    const {userId}=req.user;
    const isUser =await User.findOne({_id:userId});
    if (!isUser){
        return res.sendStatus(401);
    }
    return res.json({
        user:isUser,
        message:" ",
    });
});

//Route to handle image upload

app.post("/image-upload", upload.single("image"), async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: true, message: "No image uploaded" });
    }

    const base64 = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

    const uploaded = await cloudinary.uploader.upload(base64, {
      folder: "travel-stories",
    });

    res.status(200).json({
      imageUrl: uploaded.secure_url,
    });

  } catch (err) {
    console.error("Cloudinary error:", err);
    res.status(500).json({
      error: true,
      message: "Upload failed",
    });
  }
});

//Delete an image from uploads folder
app.delete("/delete-image",async(req,res)=>{
    const {imageUrl}=req.query;
    if (!imageUrl){
        return res.status(400).json({error:true,message:"imageUrl parameter is required"});
    }

    try{
        //extract the file name from the imageurl
        const filename=path.basename(imageUrl);
        //Define the file path
        const filePath=path.join(__dirname,'uploads',filename);
        //check if the file exists
        if (fs.existsSync(filePath)){
            //delete the file from the uploads folder
            fs.unlinkSync(filePath);
            res.status(200).json({message:"image deleted successfully"});
        }
        else{
            res.status(200).json({error:true,message:"Image not found"});
        }
    }catch(error){
        res.status(500).json({error:true,message:error.message});
    }
});

//server static files from the uploads and assets directory
app.use("/uploads",express.static(path.join(__dirname,"uploads")));
app.use("/assets",express.static(path.join(__dirname,"assets")));


//Add Travel Story
app.post("/add-travel-story",authenticateToken,async(req,res)=>{
    const {title,story,visitedLocation,imageUrl,visitedDate}=req.body;
    console.log("IMAGE URL:", imageUrl);
    const{userId}=req.user

    //validate required fields
    if(!title||!story||!visitedLocation||!imageUrl||!visitedDate){
        return res.status(400).json({
            error:true,
            message:"All fields are required"
        });
    }

    //convert visitedDate from milliseconds to Date object
    const parsedVisitedDate=new Date(parseInt(visitedDate));

    try{
        const travelStory=new TravelStory({
            title,
            story,
            visitedLocation,
            imageUrl,
            visitedDate:parsedVisitedDate,
            userId,
        });
        await travelStory.save();
        res.status(200).json({story:travelStory,message:"Added Successfully"});
    }catch(error){
        res.status(400).json({error:true,message:error.message});
    }
});

//Get all Travel Stories
app.get("/get-all-stories",authenticateToken,async(req,res)=>{
    const {userId}=req.user;
    try{
        const travelStories=await TravelStory.find({userId: userId}).sort({
            isFavourite:-1,
        });
        res.status(200).json({stories:travelStories});
    }catch(error){
        res.status(500).json({error:true,message:error.message});
    }
});

//Edit Travel Story
app.put("/edit-story/:id",authenticateToken,async(req,res)=>{
    const {id}=req.params;
    const {title,story,visitedLocation,imageUrl,visitedDate}=req.body;
    const {userId}=req.user;
    //validate required fields
    if(!title||!story||!visitedLocation||!visitedDate){
        return res.status(400).json({
            error:true,
            message:"All fields are required"
        });
    }

    //convert visitedDate from milliseconds to Date object
    const parsedVisitedDate=new Date(parseInt(visitedDate));
    try{
        //find the travel story by id and ensure it belongs to the authenticated user
        const travelStory=await TravelStory.findOne({_id:id,userId:userId});
        if (!travelStory){
            return res.status(404).json({error:true,message:"Travel story not found"});  
        }

        const placeholderImgUrl = `${req.protocol}://${req.get("host")}/assets/placeholder.png`;
        travelStory.title=title;
        travelStory.story=story;
        travelStory.visitedLocation=visitedLocation;
        travelStory.imageUrl=imageUrl||placeholderImgUrl;
        travelStory.visitedDate=parsedVisitedDate;

        await travelStory.save();
        res.status(200).json({story:travelStory,message:"Update successful"});
    }
    catch(error){
        res.status(500).json({error:true,message:error.message});
    }

});

//Delete  a travel Story
app.delete("/delete-story/:id",authenticateToken,async(req,res)=>{
    const {id}=req.params;
    const {userId}=req.user;
    try{
    //find the travel story by id and ensure it belongs to the authenticated user
        const travelStory=await TravelStory.findById(id);
        if (!travelStory){
            return res.status(404).json({error:true,message:"Travel story not found"});  
        }

        if (travelStory.userId.toString() !== userId) {
            return res.status(401).json({ error: true, message: "Unauthorized" });
        }

        //Delete the travel story from database
        await travelStory.deleteOne();

        //extract the file name from image url
        const imageUrl=travelStory.imageUrl;
        const filename=path.basename(imageUrl);

        //define the file path
        const filePath =path.join(__dirname,'uploads',filename);

        //Delete the image file from the uploads folder
        fs.unlink(filePath,(err)=>{
            if (err){
                console.error("Failed to delete image file",err);
                //optionally can respond with a success status 
                //if you don't want to treat this as critical error
            }
        });
        res.status(200).json({message:"Travel story deleted successfully"});
    }catch(error){
        res.status(500).json({error:true,message:error.message});
    }
});

//update isFavourite
app.put("/update-is-favourite/:id",authenticateToken,async(req,res)=>{
    const {id}=req.params;
    const {isFavourite}=req.body;
    const {userId}=req.user;
    try{
        const travelStory = await TravelStory.findOne({_id:id,userId:userId});
        if(!travelStory){
            return res.status(404).json({error:true,message:"Travel story not found"});
        }
        travelStory.isFavourite=isFavourite;
        await travelStory.save();
        res.status(200).json({story:travelStory,message:"Update successful"});
    }catch(err){
        res.status(500).json({error:true,message:error.message});
    }
});

//search travel stories
app.get("/search",authenticateToken,async(req,res)=>{
    const {query}=req.query;
    const {userId}=req.user;
    if (!query){
        return res.status(404).json({error:true,message:"query is required"});
    }
    try{
        const searchResults=await TravelStory.find({
            userId:userId,
            $or:[
                {title:{$regex:query,$options:"i"}},
                {story:{$regex:query,$options:"i"}},
                {visitedLocation:{$regex:query,$options:"i"}},
            ],
        }).sort({isFavourite:-1});
        res.status(200).json({stories:searchResults});
    }catch{
        res.status(500).json({error:true,message:error.message});
    }
});

//Filter travel stories by date
app.get("/travel-stories/filter",authenticateToken,async(req,res)=>{
    const {startDate,endDate}=req.query;
    const {userId}=req.user;
    try{
        //convert start and end dates from milliseconds to date objects
        const start=new Date(parseInt(startDate));
        const end=new Date(parseInt(endDate));

        //find the travel stories that belong to the authenticated user and fall within the date range
        const filteredStories=await TravelStory.find({
            userId:userId,
            visitedDate:{$gte:start,$lte:end},
        }).sort({isFavourite:-1});
        res.status(200).json({stories:filteredStories});
    }catch(error){
        res.status(500).json({error:true,message:error.message});
    }
});



app.use(express.static(path.join(__dirname, '../frontend/travel-story-app/dist')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,'../frontend/travel-story-app/dist/index.html'));
});


app.listen(8000, () => {
    console.log("Server running on port 8000");
});
module.exports=app;
