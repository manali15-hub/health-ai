const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Analysis = require('./models/Analysis');
const { calculateRisk } = require('./utils/aiEngine');
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/health-ai');

// 1. Analyze Route
// ... imports ...

// Replace your existing analyze route with this:
app.post('/api/analyze', async (req, res) => {
    console.log("📩 Request received from Frontend!"); // DEBUG LOG
    try {
        const aiResult = await calculateRisk(req.body);
        
        const record = new Analysis({
            userInput: req.body,
            aiResult
        });
        await record.save();
        
        console.log("✅ Analysis success, sending response..."); // DEBUG LOG
        res.json(aiResult);
    } catch (e) {
        console.error("💥 SERVER ERROR:", e); // DEBUG LOG
        res.status(500).json({ error: e.toString() });
    }
});

// ... rest of file ...

// 2. Fetch History
app.get('/api/history', async (req, res) => {
    const records = await Analysis.find().sort({ createdAt: -1 });
    res.json(records);
});

// 3. Update Status
app.put('/api/analysis/:id/resolve', async (req, res) => {
    await Analysis.findByIdAndUpdate(req.params.id, { status: 'Resolved', actionTaken: 'User Verified' });
    res.json({ success: true });
});

app.listen(5000, () => console.log("Server on 5000"));