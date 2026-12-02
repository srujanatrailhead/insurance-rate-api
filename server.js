const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Insurance Rating API Running');
});

const planRates = {
    'PLN1001': 210,
    'PLN1002': 235,
    'PLN1003': 260,
    'PLN1004': 280,
    'PLN1005': 300,
    'PLN1011': 390,
    'PLN1012': 420,
    'PLN1013': 450
};

app.get('/rate', (req, res) => {

    const age = parseInt(req.query.age || 18);
    const planId = req.query.planId;

    let premium = planRates[planId] || 250;

    if(age > 50)
        premium += 40;

    if(age > 65)
        premium += 90;

    res.json({
        planId,
        monthlyPremium: premium,
        annualPremium: premium * 12
    });

});

app.get('/list', (req, res) => {
    res.json(planRates);

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
