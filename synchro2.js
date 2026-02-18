function wait(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Waited for 2 seconds");
        }, 2000);

    });}

    async function show() {
        let msg = await wait();
        console.log(msg);
    }   
    show();