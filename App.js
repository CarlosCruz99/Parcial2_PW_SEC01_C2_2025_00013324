import express from "express";
import { data } from "./const.js";

const app = express();

app.use(express.json());

const PORT = 3130;

app.get('/cuentas', (req, res) => {
    const { queryParam } = req.query;
    let obj = {};

    if (!queryParam) {
        obj = {
            count: Object.keys(data).length,
            data: data
        }
        return res.json(obj);
    }

    const accounts = data.filter((i) =>
        i._id === queryParam ||
        (i.client.toLowerCase().includes(queryParam.toLowerCase())) ||
        (i.gender.toLowerCase() === queryParam.toLowerCase())
    );

    if (accounts.length === 0) {
        obj = {
            finded: false
        }
    }
    else if (accounts.length === 1) {
        obj = {
            finded: true,
            account: accounts[0]
        }
    }
    else {
        obj = {
            finded: true,
            data: accounts
        }
    }

    res.json(obj);
});

app.get('/cuenta/:id', (req, res) => {
    const { id } = req.params;
    const item = data.find((i) => i._id === id);
    let status = true;

    if (!item) {
        status = false;
    }

    const obj = {
        finded: status,
        account: item
    }

    res.json(obj);
});

app.get('/cuentasBalance', (req, res) => {
    let isActive = true;
    const items = data.find((i) => i.isActive === isActive);
    let totalSum = 0;

    if (!items) {
        isActive = false;
    }
    else {
        data.filter((i) => i.isActive === isActive)
            .forEach(i => { totalSum += Number(i.balance.replace(/[^0-9.-]+/g, "")) });
    }

    const obj = {
        status: isActive,
        accountBalance: totalSum
    };

    res.json(obj);
});

app.listen(PORT);