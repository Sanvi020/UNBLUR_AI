const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth.routes');
const briefRoutes = require('./routes/brief.routes');
const chatRoutes  = require('./routes/chat.routes')

const app = express();

app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://127.0.0.1:5173'
    ],
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());


app.use('/api/auth', authRoutes);
app.use('/api/brief', briefRoutes);
app.use("/api/chat", chatRoutes);


app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: "BLUR backend is running"
    });
});

module.exports = app;
