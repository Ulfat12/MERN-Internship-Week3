import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

    const [image, setImage] = useState(null);

    const [preview, setPreview] = useState("");

    const [uploadedImage, setUploadedImage] = useState("");

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        if(file.size > 5*1024*1024){

            alert("Image size should be less than 5MB");

            return;

        }

        setImage(file);

        setPreview(URL.createObjectURL(file));

        setUploadedImage("");

        setMessage("");

    };

    const uploadImage = async () => {

        if (!image) {

            alert("Please select an image");

            return;

        }

        const formData = new FormData();

        formData.append("image", image);

        try{

            setLoading(true);

            const response = await axios.post(

                "http://localhost:5000/api/upload",

                formData,

                {

                    headers:{

                        "Content-Type":"multipart/form-data"

                    }

                }

            );

            setUploadedImage(response.data.imageUrl);

            setMessage("✅ Image uploaded successfully");

        }

        catch(error){

            alert("Upload Failed");

            console.log(error);

        }

        finally{

            setLoading(false);

        }

    };

    return(

        <div className="container">

            <div className="card">

                <h1>📷 Image Upload</h1>

                <p>Upload your favorite image</p>

                <div className="upload-box">

                    <input

                        type="file"

                        accept="image/*"

                        onChange={handleImageChange}

                    />

                </div>

                {

                    preview &&

                    <>

                        <h3 className="preview-title">

                            Preview

                        </h3>

                        <img

                            src={preview}

                            alt="Preview"

                            className="image"

                        />

                    </>

                }

                <button

                    onClick={uploadImage}

                    disabled={loading}

                >

                    {

                        loading ?

                        "Uploading..."

                        :

                        "Upload Image"

                    }

                </button>

                {

                    message &&

                    <p className="success">

                        {message}

                    </p>

                }

                {

                    uploadedImage &&

                    <>

                        <h3 className="preview-title">

                            Uploaded Image

                        </h3>

                        <img

                            src={uploadedImage}

                            alt="Uploaded"

                            className="image"

                        />

                    </>

                }

            </div>

        </div>

    );

}

export default App;