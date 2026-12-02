const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Insurance Rating API Running');
});

app.get('/rate', (req, res) => {

    const age = parseInt(req.query.age || 18);
    const zipcode = req.query.zipcode || '';
    const plan = req.query.plan || '';

    let premium = 200;

    if(age > 40)
        premium += 50;

    if(age > 60)
        premium += 100;

    if(plan.includes('Senior'))
        premium += 75;

    if(zipcode.startsWith('75'))
        premium += 25;

    res.json({
        age,
        zipcode,
        plan,
        monthlyPremium: premium,
        annualPremium: premium * 12
    });

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});