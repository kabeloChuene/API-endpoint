const express = require("express");

const app = express();
app.use(express.json());

app.post("/webhook", (req, res) => {
    const { data } = req.body;

    // Validate input
    if (!data || typeof data !== "string") {
        return res.status(400).json({
            error: "Invalid input. 'data' must be a string."
        });
    }

    // Converting string to array of characters
    const charArray = data.split("");

    // Sorting alphabetically
    const sortedArray = charArray.sort((a, b) => a.localeCompare(b));

    return res.status(200).json({
        word: sortedArray
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});