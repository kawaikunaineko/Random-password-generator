function toGeneratePswrd(length, includeUprC, includeLowerC, includeNum, includeSym){

    const lowercaseChars = 'abcdefghijklmnopqrstuvwzyz';
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numChars = '1234567890';
    const symChars = '.!@#$%^&*';

    let allowedChars = '';
    let pswrd = '';

    allowedChars += includeUprC? uppercaseChars : "";
    allowedChars += includeLowerC? lowercaseChars : "";
    allowedChars += includeNum? numChars : "";
    allowedChars += includeSym? symChars : "";


    if(length<= 0){
        return'(password length should be atleast 1)';
    }

    if(allowedChars.length ===0){
        return '(atleast one set of char needs to be selected)'
    }

    for(i= 0; i<length; i++){
        const randomIndex = Math.floor(Math.random()*allowedChars.length);
        pswrd += allowedChars[randomIndex];
    }

    return pswrd;
}


//declaring constants
const pswrd_length = 12;
const includeLowerCase= true;
const includeUpperCase = true;
const includeNum = true;
const includeSymbols = true;


const pswrd = toGeneratePswrd(pswrd_length, includeLowerCase, includeUpperCase, includeNum, includeSymbols);

console.log(`Generated Password : ${pswrd}`);