const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.send('<h1>Docker + GitHub Actions + Azure ACR 자동 배포 성공! 🚀</h1>');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
