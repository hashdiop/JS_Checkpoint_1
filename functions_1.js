// *****************************************************************

function minMax(arr) {

    let max=-Infinity;
    let min=Infinity;
    
    for (let i in arr){
        for (let j in arr){
            // Extraction du max
            if (arr[i]>=arr[j]){
                if (arr[i]>max){
                    max=arr[i];
                }
            }
            // Extraction du min
            else if(arr[i]<=arr[j]){
                if (arr[i]<min){
                    min=arr[i];
                }
                
            }
        }
    }
    
    let MinMax=[min,max];
    if(min==Infinity){
        MinMax=[0,0];
    }
    return MinMax;
	}


// *****************************************************************

function sumOfCubes(nums) {
	let somme=0;
    for (let i in nums){
        somme= somme + nums[i]**3;
    }
    return somme;
}

// *****************************************************************
function redundant(str) {
 return function redundant(str){
    return str;
 }
}

console.log(redundant("Cheikh"));

// *****************************************************************

function sevenBoom(arr) {
   caractere=arr.join(" * ");
for (let char in caractere){
    if(caractere[char]=="7"){
       var sortie="Boom!";
        break;
    }
    else{
        sortie = "there is no 7 in the array"
    }
}
return sortie;
}


// *****************************************************************

function isSymmetrical(num) {
    number=num.toString();
    let i = number.length;
    var IsSymetric;
    for (let indice =0; indice<i ;indice++){
        if(number[indice]==number[i-1-indice]){
            IsSymetric=true;
            continue;
        }
        else{
            IsSymetric=false;
            break;
    }
}
return IsSymetric;
}

console.log(isSymmetrical(223242));