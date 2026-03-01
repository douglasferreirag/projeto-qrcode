const mainPrompt = [

    {

        name: "Select",
        description: "Escolha a ferramenta (1 - QRCODE ou2 - para PASSWORD)" ,
        pattern: /^[1,2]+$/,
        message:"Escolha apenas entre 1 e 2",
        required: true,

    }
    
]