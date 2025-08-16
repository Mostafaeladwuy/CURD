let title = document.getElementById('title')
let price = document.getElementById('price')
let taxes = document.getElementById('taxes')
let ads = document.getElementById('ads')
let discount = document.getElementById('discount')
let count = document.getElementById('count')
let category = document.getElementById('category')
let submit = document.getElementById('submit')
let total = document.getElementById('total')

let mood = 'create'
let tmp;
function satPrice(){
    if(price.value !=''){
        let raset = (+price.value + +taxes.value + +ads.value)- +discount.value;
        total.innerHTML= raset
        total.style.background = '#040'
    }else{
        total.innerHTML = ''
        total.style.background = '#81062d'
    }
}


let datepro = [];
if (localStorage.product != null) {
    datepro = JSON.parse (localStorage.product)
}else {
    datepro = []
}


submit.onclick = function(){
    let newPro = {
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }


    if (mood==='create') {
           if(newPro.count > 1) {
        for(let i = 0; i < newPro.count; i++){
            datepro.push(newPro);
        }
    }else {
         datepro.push(newPro);
    } 
    }else {
        datepro[tmp]=newPro
        mood = 'create'
        submit.innerHTML = 'Create'
        count.style.display = 'block'
    }
    localStorage.setItem('product',JSON.stringify(datepro));
    claerdate () 
    showDate()
}

function claerdate () {
    title.value = ''
    price.value = ''
    taxes.value = ''
    ads.value = ''
    total.innerHTML = ''
    count.value = ''
    category.value = ''
}

function showDate() {
    satPrice()
    let tebol = ''
    for (let i = 0;i<datepro.length; i++) {
        tebol += `
             <tr>
                <td>${i}</td>
                <td>${datepro[i].title}</td>
                <td>${datepro[i].price}</td>
                <td>${datepro[i].taxes}</td>
                <td>${datepro[i].ads}</td>
                <td>${datepro[i].discount}</td>
                <td>${datepro[i].total}</td>
                <td>${datepro[i].category}</td>
                <td><button  onclick="updateDate(${i})" id="update">update</button></td>
                <td><button onclick="dalet(${i})" id="delete">delete</button></td>
            </tr>
        `
    }
    document.getElementById('tbody').innerHTML=tebol
    let btnclear = document.getElementById('daletAll')
    if(datepro.length>0) {
        btnclear.innerHTML = `
        <button onclick='daletall()'>Delete All (${datepro.length})</button>
        `
    }
}

showDate()

function dalet(i) {
    datepro.splice(i,1)
    localStorage.product = JSON.stringify(datepro)
    showDate()

}

function daletall () {
    localStorage.clear()
    datepro.splice(0)

    showDate()
}

function updateDate(i) {
    title.value = datepro[i].title
    price.value = datepro[i].price
    taxes.value = datepro[i].taxes
    ads.value = datepro[i].ads
    discount.value = datepro[i].discount
    satPrice()
    category.innerHTML = datepro[i].category
    count.style.display = 'none'
    submit.innerHTML = 'Update'
    tmp = i
    mood = 'update'
    scroll({
        top:0,
        behavior:'smooth'
    })
}



let getsearch = 'titel'
function setsearch(id){
    let search = document.getElementById('search')
    if (id=='searchtitle') {
        getsearch = 'titel'
        search.placeholder = 'Search By Title'
    }else {
        getsearch = 'category'
        search.placeholder = 'Search By Category'
    }
    search.focus()
}