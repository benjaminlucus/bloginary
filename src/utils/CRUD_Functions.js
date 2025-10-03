const deleteBlogs = async (blogId) => {
    try {
        const deleteRes = await fetch(`/api/blogs/${blogId}/delete`, {
            method: "DELETE",
        });

        const data = await deleteRes.json();

        if (deleteRes.ok) {
            alert("Blog Deleted!");
        } else {
            alert("Error: " + data.message);
        }
    } catch (error) {
        console.error("Blog Delete error:", error);
        alert("Something went wrong!");
    }
};


const updateBlogs = async (blogId, updatedData) => {
    try {
        const updateRes = await fetch(`/api/blogs/${blogId}/update`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedData),
        });

        const data = await updateRes.json();

        if (updateRes.ok) {
            alert("Blog Updated!");
        } else {
            alert("Error: " + data.message);
        }
    } catch (error) {
        console.error("Blog Update error:", error);
        alert("Something went wrong!");
    }
};


export {updateBlogs, deleteBlogs}