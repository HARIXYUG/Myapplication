const express = require('express')
const dotenv = require ('dotenv')
dotenv.config()

app=express()
app.use(express.json());


const PORT=3002;


let products = [
    { Productid: 1, Productname: 'cup', ProductDescription: 'guhgihuihui', Productcount:30 },
    { Productid: 2, Productname: 'ball', ProductDescription: 'ghuhyuihui', Productcount:25 }
];

let nextId = 3;

app.post('/api/product', (req, res) => {
    const { Productname , ProductDescription , Productcount } = req.body;
    
    if (!Productname || !ProductDescription ) {
        return res.status(400).json({
            success: false,
            message: 'Please provide Productname and ProductDescription and Productcount'
        });
    }
    
    const newProductcount = {
        Productid: nextId++,
        Productname,
        ProductDescription,
        Productcount
    };
    
    products.push(newProductcount);
    
    res.status(201).json({
       success: true,
        message: 'Product created successfully',
        data: products
    });
});

app.get('/api/product', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'product retrieved successfully',
        data: products,
    });
});

app.listen(PORT, () => {
  console.log(`Server up and Running on PORT : ${PORT}`);
});