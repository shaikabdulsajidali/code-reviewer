# CODE-REVIEWER WITH GEMINI



- const express=require('express')

- server creation
    const app=express()  <!-- server created but not started -->

- server started
    app.listen(3000,()=>{               <!-- server started -->
        console.log('server started listening at port 3000')
    })

- to access env variables
    const dotenv= require('dotenv').config()

## Procedure

- http://ai.google.dev/ in browser for gemini api key.
- In http://ai.google.dev/ api keys documentation get 'Gemini Developer API'.
    - for explicit api key control
         const ai = new GoogleGenAI({ apiKey: "YOUR_API_KEY" });
    - for implicit api key keep apikey name as "GEMINI_API_KEY"
        const ai = new GoogleGenAI({});





### packeges used 
- express : nodeJs framework
- nodemon : Auto run on changes
- dotenv  : for accessing environmental variables (.env)


### structure
- CODE_REVIEWER
    - BackEnd
        - node_modules
        - src
            - app.js
        - package.json
        - package-lock.json
    - README.md
    - FrontEnd



### package installation
- npm init -y
- npm i express nodemon dotenv
- npm i @google/genai     <!-- installing google genai sdk for using gemini in js -->
- npm i cors 