import express from 'express';

const app = express();


app.use((req, res, next) => {
    if (req.path === '/admin') {
        res.json({
            success: false, 
            authoriazationStatus: 'Admin Role Not Found',
            middleware: 1,
        });
        
        // next()
    }
    
    next();
});

app.use((req, res, next) => {
    console.log('This is the second middleware');
    
    next();
});

app.set('view engine', 'ejs');

// app.use(express.static('./public')); // ignore

app.get('/', (req, res) => {
    res.send('Hello World!');
})

app.get('/about', (req, res) => {
    res.render('about', {year: 2030});
});

app.get('/admin', (req, res) => {
    res.send('This is the admin panel need authentication and authorization of the user.role');
});

app.get('/contact', (req, res) => {
    res.send("This is the contact page of our website.");
});

app.get('/founder', (req, res) => {
    res.json({
        success: true, 
        status: 200, 
        authorizationCheck: true,
        authenticationCheck: true,
    })
})

app.get('/profile/:id', (req, res) => {
    res.send(`${req.params.id} profile fetching data`)
})


app.listen(3000);