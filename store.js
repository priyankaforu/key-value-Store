const fs = require('fs');
const { argv } = require('node:process');

let data = "\n";
let search;
let kValue="";
const dataMap = new Map();

if(fs.existsSync('data.txt')){
        let fileData = fs.readFileSync("data.txt","utf8");

        if (argv[2] == 'erase'){

            fs.writeFileSync("data.txt",data);
        }
        else if(argv[2] == 'set') {
            if(argv.length >= 5){
                for(let i=5; i<argv.length;i++){
                    kValue = kValue.concat(" ",argv[i]);
                }
            }
            fs.appendFileSync("data.txt","\n"+argv[3]+":"+argv[4]+kValue);
        }else if(argv[2] == 'get') {
            let words = fileData.split("\n");
            for(const line of words){
                let keyValues = line.split(":");
                dataMap.set(keyValues[0],keyValues[1]);
                /*if(keyValues[0] == argv[3]){
                }*/
            }
            search = "\n"+dataMap.get(argv[3]);
            console.log(search);
        }
        else {
            console.log('Please enter the valid text');
        }
    
}else{
    fs.writeFileSync("data.txt",data);
}

