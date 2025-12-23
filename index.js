const express =require("express");
const mongoose = require("mongoose");
const DateModel = require("./models");
const app = express();
const port =5000;

app.use(express.json());

app.post("/create",async (req,res) => {
    try {
        const data = await DateModel.create(req.body);
res.status(201).json(data);
    }catch(err) {
        res.status(500).json({error: err.message});
    }
});

app.post("/create-many", async (req, res) => {
    try {
        const data = req.body;

        if (!Array.isArray(data) || data.length === 0) {
            return res.status(400).json({
                message: "Request body should be a non-empty array"
            });
        }

        const result = await DateModel.insertMany(data);



        res.status(201).json({
            message: "Data inserted successfully",
            count: result.length,
            data: result
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/date-range", async (req, res) => {
    try {
        const { startDate, endDate } = req.query;

        if (!startDate || !endDate) {
            return res.status(400).json({
                message: "startDate and endDate are required"
            });
        }

        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);

        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);

        const data = await DateModel.find({

            date: {
                $gte: start,
                $lte: end
            }
        });

        res.status(200).json(data);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete("/delete-by-date", async (req, res) => {
    try {
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({
                message: "date is required"
            });
        }

        const start = new Date(date);
        start.setHours(0, 0, 0, 0);

        const end = new Date(date);
        end.setHours(23, 59, 59, 999);

        const result = await DateModel.deleteMany({
            date: {
                $gte: start,
                $lte: end
            }
        });

        res.status(200).json({
            message: "Data deleted successfully",
            deletedCount: result.deletedCount
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete("/delete-by-range", async (req, res) => {
    try {
        const { startDate, endDate } = req.query;

        if (!startDate || !endDate) {
            return res.status(400).json({
                message: "startDate and endDate are required"
            });
        }

        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);

        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);

        const result = await DateModel.deleteMany({
            date: { $gte: start, $lte: end }
        });

        res.status(200).json({
            message: "Data deleted successfully",
            deletedCount: result.deletedCount
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



mongoose.connect 
("mongodb+srv://ravinverma:ravinverma@cluster0.pcwzvnk.mongodb.net/?appName=Cluster0").then(() =>{
}) .catch((err)=>{
    console.log("database is not connected",err)
})
app.listen(5000,() => {
    console.log("server is runnig , http://localhost:5000" )

});