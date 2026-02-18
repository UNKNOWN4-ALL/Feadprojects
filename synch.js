function Register() {
    return new Promise((resolve, reject) => {
        let success = true;
        if (success) {
            resolve("Registration successful"); 
        } else {
            reject("Registration failed"); 
        }   }); }

        Register()
        .then((data) => {
            console.log(data); 
        })        .catch((error) => {
            console.error(error); 
        });