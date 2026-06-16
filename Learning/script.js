// import express from 'express';

// const app = express();
// const PORT = 3000;

// app.use(express.json());  // In-Built Middleware to Parse Incoming JSON data

// app.use((req, res, next) => {
//     if (req.path === '/admin') {
//         res.json({
//             success: false, 
//             authoriazationStatus: 'Admin Role Not Found',
//             middleware: 1,
//         });
        
//         // next()
//     }
    
//     next();
// });

// app.use((req, res, next) => {
//     console.log('This is the second middleware');
    
//     next();
// });

// app.set('view engine', 'ejs');

// // app.use(express.static('./public')); // ignore

// app.get('/', (req, res) => {
//     res.send('Hello World!');
// })

// app.get('/about', (req, res) => {
//     res.render('about', {year: 2030});
// });

// app.get('/admin', (req, res) => {
//     res.send('This is the admin panel need authentication and authorization of the user.role');
// });

// app.get('/contact', (req, res) => {
//     res.send("This is the contact page of our website.");
// });

// app.get('/founder', (req, res) => {
//     res.json({
//         success: true, 
//         status: 200, 
//         authorizationCheck: true,
//         authenticationCheck: true,
//     })
// })

// app.get('/profile/:id', (req, res) => {
//     res.send(`${req.params.id} profile fetching data`)
// })

// app.get('/test', (req, res) => {
//     res.status(200).send({
//         name: "Polo Shirt",
//         size: 'lg',
//         color: 'black',
//         material: 'cotton',
//     })
// })

// app.get('/tshirt/:id', (req, res) => {
//     const {id} = req.params;

//     res.status(200).send({
//         id: id,
//         name: 'Henley'
//     })
// })

// app.get('/tshirt', (req, res) => {

//     const { name } = req.query;

//     res.status(200).send({
//         // id: id,
//         // name: name
//         name: name,
//     })
// })

// app.post('/tshirt/:id', (req, res) => { 
//     const { id } = req.params;
//     const { name } = req.body;

//     res.status(200).send({
//         id: id,
//         success: true,
//         action: 'Tshirt Name created',
//         name: name,
//     })
// })

// app.put('/tshirt/:id', (req, res) => {
//     const { id } = req.params;
//     const { updateValue } = req.body;

//     res.status(200).json({
//         id: id,
//         success: true,
//         action: 'valueUpdated',
//         updateValue: updateValue,
//     })

// });

// app.delete('/tshirt/:id', (req, res) => {
//     const { id } = req.params;

//     res.status(200).json({
//         id: id,
//         success: true,
//         action: 'delete tshirt',
//     })
// })

// app.listen(PORT);



import { app } from "./app.js";


app.listen(3000, () => {
    console.log('Server is running on PORT 3000')
})