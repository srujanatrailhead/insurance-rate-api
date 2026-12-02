const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Insurance Rating API Running');
});

const planRates = {
  "PLN-YTH-STR": 142.00,
  "PLN-BRZ-ESS": 189.00,
  "PLN-SLV-MW": 259.00,
  "PLN-SLV-PLUS": 284.00,
  "PLN-GLD-PRM": 362.00,
  "PLN-PLT-ELT": 512.00,
  "PLN-MED-ADV": 29.00,
  "PLN-MED-SUPG": 168.00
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
