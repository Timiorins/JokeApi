import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const baseURL = "https://v2.jokeapi.dev";

app.use(express.static("public"));

app.get("/", async(req ,res)=>{
    try{
         const result = await axios.get(baseURL+ "/joke/Any?type=twopart")
         let response = result.data;
        // on data recieved, transfer it to the ejs file
              //  If type == "twopart", the joke has the "setup" and "delivery" properties
                res.render("index.ejs",{
                    category:response.category,
                    setup:response.setup,
                    delivery:response.delivery,
               });
        } catch(err){
        console.error(`Error: ${err}`);
        console.log(error.response.data);
        res.status(500);
    }; 
})
  
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });