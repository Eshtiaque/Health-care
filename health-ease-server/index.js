// FORCING NEW VERCELL BUILD
require('dotenv').config()
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB URI: Environment variables must be set in Vercel
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.eeu0ppt.mongodb.net/?retryWrites=true&w=majority`;

// Create a MongoClient
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
    await client.connect();
    console.log("Database Connected Successfully ✅");

    const userCollection = client.db("health-ease").collection("users");
    const doctorsCollection = client.db("health-ease").collection("doctors");
    const guestBookingsCollection = client.db("health-ease").db.collection("guestBookings");

  
    
    app.get('/api/userss', async (req, res) => {
      try {
        const users = await userCollection.find({}).toArray();
        res.send(users);
      } catch (error) {
        // If this throws, it means the client side logic is failing, not the server startup
        res.status(500).send({ message: "Failed to fetch users", error });
      }
    });

//DOCTOR GET APIs




//                   GUEST BOOKING CRUD APIs

app.post('/guest-bookings', async (req, res) => {
    const booking = req.body;
    const result = await guestBookingsCollection.insertOne({ 
        ...booking, 
        checkInTime: new Date() 
    });
    res.status(201).send(result);
});

app.get('/guest-bookings', async (req, res) => {
    const result = await guestBookingsCollection.find().sort({ checkInTime: -1 }).toArray();
    res.send(result);
});

app.patch('/guest-bookings/:id', async (req, res) => {
    const id = req.params.id;
    const updateData = req.body;
    if (!ObjectId.isValid(id)) {
        return res.status(400).send({ message: 'Invalid ID' });
    }
    const filter = { _id: new ObjectId(id) };
    const updateDoc = { $set: updateData };
    
    const result = await guestBookingsCollection.updateOne(filter, updateDoc);
    res.send(result);
});

app.delete('/guest-bookings/:id', async (req, res) => {
    const id = req.params.id;
    if (!ObjectId.isValid(id)) {
        return res.status(400).send({ message: 'Invalid ID' });
    }
    const query = { _id: new ObjectId(id) };
    const result = await guestBookingsCollection.deleteOne(query);
    res.send(result);
});



app.get('/doctors', async (req, res) => {
    const result = await doctorsCollection.find().toArray();
    res.send(result);
});


app.get('/doctors/:id', async (req, res) => {
    const id = req.params.id;
    const query = { id: parseInt(id) }; 
    
    const result = await doctorsCollection.findOne(query);

    if (!result) {
        return res.status(404).send({ message: "Doctor not found with this ID." });
    }
    res.send(result);
});



  } catch (error) {
    // This logs if the initial MongoDB connection fails
    console.error("Failed to connect to database:", error);
  }
}

// Execute the function
run().catch(console.error);


app.get('/', (req, res) => {
  res.send('Health Ease Hospital Server is running!');
});

module.exports = app;