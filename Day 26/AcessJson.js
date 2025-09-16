let jsonRes=
'{"fact":"Approximately 40,000 people are bitten by cats in the U.S. annually.","length":68}';


let validRes= JSON.parse(jsonRes);//to parse a string data into a JS object
//print
console.log(validRes.fact);