const PORT = process.env.PORT || 1231;


let my_image_url = `/vandana/my-photos/passwords`;



const white_list = {
    origin : ["https://my-photos-vlss.onrender.com/"],
    methods : ["GET","POST"],
    allowedHeaders : ["Content-Type"]
}

export {PORT,my_image_url,white_list};