var form = document.getElementById("myForm"),
    imgInput = document.querySelector(".img"),
    file = document.getElementById("imgInput"),
    productName = document.getElementById("name"),
    price = document.getElementById("price"),
    description = document.getElementById("description"),
    category = document.getElementById("category"),
    availability = document.getElementById("availability"),
    ratings = document.getElementById("ratings"),
    sDate = document.getElementById("sDate"),
    submitBtn = document.querySelector(".submit"),
    userInfo = document.getElementById("data"),
    modal = document.getElementById("userForm"),
    modalTitle = document.querySelector("#userForm .modal-title"),
    newUserBtn = document.querySelector(".newUser")


let getData = localStorage.getItem('userProfile') ? JSON.parse(localStorage.getItem('userProfile')) : []

let isEdit = false, editId
showInfo()

newUserBtn.addEventListener('click', ()=> {
    submitBtn.innerText = 'Submit',
    modalTitle.innerText = "Fill the Form"
    isEdit = false
    imgInput.src = "./image/Profile Icon.webp"
    form.reset()
})


file.onchange = function(){
    if(file.files[0].size < 1000000){  
        var fileReader = new FileReader();

        fileReader.onload = function(e){
            imgUrl = e.target.result
            imgInput.src = imgUrl
        }

        fileReader.readAsDataURL(file.files[0])
    }
    else{
        alert("This file is too large!")
    }
}


function showInfo(){
    document.querySelectorAll('.productDetails').forEach(info => info.remove())
    getData.forEach((element, index) => {
        let createElement = `<tr class="productDetails">
            <td>${index+1}</td>
            <td><img src="${element.picture}" alt="" width="100" height="100"></td>
            <td>${element.productName}</td>
            <td>${element.productPrice}</td>
            <td>${element.productDescription}</td>
            <td>${element.productCategory}</td>
            <td>${element.productAvailability}</td>
            <td>${element.productRating}</td>
            <td>${element.productReviews}</td>
            


            <td>

            
            <button class="btn btn-success" onclick="readInfo('${element.picture}', '${element.productName}', '${element.productPrice}','${element.productDescription}', '${element.productCategory}', '${element.productAvailability}','${element.productRating}', '${element.productReviews}')" data-bs-toggle="modal" data-bs-target="#readData">
            <img src="look.svg" id="lookBtn"></img>
            </button>
            
             <button class="btn btn-primary" onclick="editInfo(${index}, '${element.picture}', '${element.productName}', '${element.productPrice}', '${element.productDescription}', '${element.productCategory}', '${element.productAvailability}', '${element.productRating}', '${element.productReviews}')" data-bs-toggle="modal" data-bs-target="#userForm"><img src=pencil.svg id="updatebtn"></img></button>
                <button class="btn btn-danger" onclick="deleteInfo(${index})"><img src="delete.svg" id="deletebtn"></img>
                

                            
            </td>
        </tr>`

        userInfo.innerHTML += createElement
    })
}
showInfo()


function readInfo(pic, name, price, description, category, availability, ratings, reviews){
    document.querySelector('.showImg').src = pic,
    document.querySelector('#showName').value = name,
    document.querySelector("#showPrice").value = price,
    document.querySelector("#showDescription").value = description,
    document.querySelector("#showCategory").value = category,
    document.querySelector("#showAvailability").value = availability,
    document.querySelector("#showRatings").value = ratings,
    document.querySelector("#showReviews").value = reviews
}


function editInfo(index, pic, name, price, description, category, availability, ratings, reviews){
    isEdit = true
    editId = index
    imgInput.src = pic
    productName.value = name
    price.value = price
    description.value = description
    category.value = category
    availability.value= availability
    ratings.value = ratings
    reviews.value = reviews
    submitBtn.innerText = "Update"
    modalTitle.innerText = "Update The Form"
}


function deleteInfo(index){
    if(confirm("Are you sure want to delete this product from the catalogue?")){
        getData.splice(index, 1)
        localStorage.setItem("userProfile", JSON.stringify(getData))
        showInfo()
    }
}


form.addEventListener('submit', (e)=> {
    e.preventDefault()

    const information = {
        picture: imgInput.src == undefined ? "./image/Profile Icon.webp" : imgInput.src,
        productName: productName.value,
        productPrice: price.value,
        productDescription: description.value,
        productCategory: category.value,
        productAvailability: availability.value,
        productRating: ratings.value,
        productReviews: reviews.value
    }

    if(!isEdit){
        getData.push(information)
    }
    else{
        isEdit = false
        getData[editId] = information
    }

    localStorage.setItem('userProfile', JSON.stringify(getData))

    submitBtn.innerText = "Submit"
    modalTitle.innerHTML = "Fill The Form"

    showInfo()

    form.reset()

    imgInput.src = "./image/Profile Icon.webp"  

    
})