
//111111
const normalizeUnits=(manifest)=>{
  let newManifest =  { ...manifest };
  if(newManifest.unit==="lb"){

    newManifest.weight = newManifest.weight*0.45;
    newManifest.unit="kg"; 
  }
  
  return newManifest;
  // return another manifet
  
}


//222222
const validateManifest=(manifest)=>{
  const newManifest= { ...manifest };
  let error={};
 
if (!newManifest.hasOwnProperty("containerId")) {
  error.containerId = "Missing";
} 
else if (
  !Number.isInteger(newManifest.containerId) ||
  newManifest.containerId <= 0
) {
  error.containerId = "Invalid";
}
  
    //destination check
  if(!newManifest.hasOwnProperty("destination")){
    error.destination="Missing";
  }else if(typeof newManifest.destination !=="string" || newManifest.destination.trim()===""){
    error.destination="Invalid";
  }


    //weight check
  if(!newManifest.hasOwnProperty("weight")){
    error.weight="Missing";
  } else if(typeof newManifest.weight !== "number" ||
    Number.isNaN(newManifest.weight) ||
    newManifest.weight <=0
  )
  {
    error.weight="Invalid";
  }


    //unit check
  if(!newManifest.hasOwnProperty("unit")){
    error.unit="Missing";
  }else if(newManifest.unit !=="kg" && newManifest.unit !=="lb"){
    error.unit="Invalid";
  }

    //hazmat check
  if(!newManifest.hasOwnProperty("hazmat")){
    error.hazmat="Missing";
  } else if(typeof newManifest.hazmat !== "boolean"){
    error.hazmat = "Invalid";
  }

return error;

}



//333333
const processManifest = (manifest) => {
  const errors = validateManifest(manifest);

  // if there are ANY validation errors
  if (Object.keys(errors).length !== 0) {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(errors);
  } 
  // if manifest is valid
  else {
    const normalizedManifest = normalizeUnits(manifest);
    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalizedManifest.weight} kg`);
  }
};


