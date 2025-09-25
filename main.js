let category = document.getElementById('category');
let title = document.getElementById('product');
let quantity = document.getElementById('quantity');
let price = document.getElementById('price');
let totalLabel = document.getElementById('total');
let totalPrice = 0

let add = document.getElementById('add');

let table = document.querySelector('table');
let tbody = document.querySelector('tbody');
let searcher = document.getElementById('Search');

let counter = localStorage.length;


let data = []
let tmp = 0;

function localStorageReader() {
  if (localStorage.product != null) {
    data = JSON.parse(localStorage.getItem('product'));
  }
  else {
    data = [];
  }

}

localStorageReader();


function clearLocalStorage() {
  localStorage.removeItem('product');
  localStorageReader();
  read();
}


function getTotal() {

  totalPrice = Number(price.value) * Number(quantity.value);
  totalLabel.value = "total:" + String(totalPrice);

}

function deleteitem(index) {
  data.splice(index, 1);
  localStorage.product = JSON.stringify(data)
  read();
}

add.addEventListener('click', () => {
  if (add.textContent == 'add') {
    if (category.value &&
      title.value &&
      quantity.value &&
      price.value &&
      totalLabel.value) {
      let product = {
        // id: data.length + 1,
        title: title.value,
        category: category.value,
        quantity: quantity.value,
        price: price.value,
        total: totalPrice,
      }

      data.push(product);
      localStorage.setItem('product', JSON.stringify(data));

      read();
      ClearInputs();
    }


    else {
      alert('complete all fields please ')
    }
  }

  else {
    if (category.value &&
      title.value &&
      quantity.value &&
      price.value) {
      data[tmp].title = title.value;
      data[tmp].category = category.value;
      data[tmp].quantity = quantity.value;
      data[tmp].price = price.value;
      data[tmp].total = totalPrice;
      localStorage.product = JSON.stringify(data);
      read();
      ClearInputs();
      add.textContent = 'add'
    }

  }



})


function ClearInputs() {
  category.value = '';
  title.value = '';
  quantity.value = '';
  price.value = '';
  totalLabel.value = '';
}

function updateItem(i) {
  category.value = data[i].category;
  title.value = data[i].title;
  quantity.value = data[i].quantity;
  price.value = data[i].price;
  getTotal();

  add.innerHTML = 'edit';

  tmp = i;


}

function read() {
  tbody.innerHTML = '';
  data.forEach((element, index) => {
    tbody.innerHTML += `<td class='text-center'>${index + 1}</td>
<td class = 'text-center'>${element.category}</td>
<td class = 'text-center'>${element.title}</td>
<td class = 'text-center'>${element.quantity}</td>
<td class = 'text-center'>${element.total}</td>
<td class="p-4 text-center">
<div class="flex items-center justify-center">
    <button class="mr-3 cursor-pointer" title="Edit" onclick="updateItem(${index})" >
        <svg xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5 fill-green-500 hover:fill-green-700" viewBox="0 0 348.882 348.882">
            <path
                d="m333.988 11.758-.42-.383A43.363 43.363 0 0 0 304.258 0a43.579 43.579 0 0 0-32.104 14.153L116.803 184.231a14.993 14.993 0 0 0-3.154 5.37l-18.267 54.762c-2.112 6.331-1.052 13.333 2.835 18.729 3.918 5.438 10.23 8.685 16.886 8.685h.001c2.879 0 5.693-.592 8.362-1.76l52.89-23.138a14.985 14.985 0 0 0 5.063-3.626L336.771 73.176c16.166-17.697 14.919-45.247-2.783-61.418zM130.381 234.247l10.719-32.134.904-.99 20.316 18.556-.904.99-31.035 13.578zm184.24-181.304L182.553 197.53l-20.316-18.556L294.305 34.386c2.583-2.828 6.118-4.386 9.954-4.386 3.365 0 6.588 1.252 9.082 3.53l.419.383c5.484 5.009 5.87 13.546.861 19.03z"
                data-original="#000000" />
            <path
                d="M303.85 138.388c-8.284 0-15 6.716-15 15v127.347c0 21.034-17.113 38.147-38.147 38.147H68.904c-21.035 0-38.147-17.113-38.147-38.147V100.413c0-21.034 17.113-38.147 38.147-38.147h131.587c8.284 0 15-6.716 15-15s-6.716-15-15-15H68.904C31.327 32.266.757 62.837.757 100.413v180.321c0 37.576 30.571 68.147 68.147 68.147h181.798c37.576 0 68.147-30.571 68.147-68.147V153.388c.001-8.284-6.715-15-14.999-15z"
                data-original="#000000" />
        </svg>
    </button>
    <button title="Delete" class="cursor-pointer " onclick="deleteitem(${index})">
        <svg xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5 fill-red-500 hover:fill-red-700" viewBox="0 0 24 24">
            <path
                d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"
                data-original="#000000" />
            <path
                d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"
                data-original="#000000" />
        </svg>
    </button>
</div>
</td>


`
  });
}


function searchItem(item) {
  tbody.innerHTML = '';
  for (let index = 0; index < data.length; index++) {
    let element = data[index];

    if (element.title.includes(item)) {

      tbody.innerHTML += `<td class='text-center'>${index + 1}</td>
<td class = 'text-center'>${element.category}</td>
<td class = 'text-center'>${element.title}</td>
<td class = 'text-center'>${element.quantity}</td>
<td class = 'text-center'>${element.total}</td>
<td class="p-4 text-center">
<div class="flex items-center justify-center">
    <button class="mr-3 cursor-pointer" title="Edit" onclick="updateItem(${index})" >
        <svg xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5 fill-green-500 hover:fill-green-700" viewBox="0 0 348.882 348.882">
            <path
                d="m333.988 11.758-.42-.383A43.363 43.363 0 0 0 304.258 0a43.579 43.579 0 0 0-32.104 14.153L116.803 184.231a14.993 14.993 0 0 0-3.154 5.37l-18.267 54.762c-2.112 6.331-1.052 13.333 2.835 18.729 3.918 5.438 10.23 8.685 16.886 8.685h.001c2.879 0 5.693-.592 8.362-1.76l52.89-23.138a14.985 14.985 0 0 0 5.063-3.626L336.771 73.176c16.166-17.697 14.919-45.247-2.783-61.418zM130.381 234.247l10.719-32.134.904-.99 20.316 18.556-.904.99-31.035 13.578zm184.24-181.304L182.553 197.53l-20.316-18.556L294.305 34.386c2.583-2.828 6.118-4.386 9.954-4.386 3.365 0 6.588 1.252 9.082 3.53l.419.383c5.484 5.009 5.87 13.546.861 19.03z"
                data-original="#000000" />
            <path
                d="M303.85 138.388c-8.284 0-15 6.716-15 15v127.347c0 21.034-17.113 38.147-38.147 38.147H68.904c-21.035 0-38.147-17.113-38.147-38.147V100.413c0-21.034 17.113-38.147 38.147-38.147h131.587c8.284 0 15-6.716 15-15s-6.716-15-15-15H68.904C31.327 32.266.757 62.837.757 100.413v180.321c0 37.576 30.571 68.147 68.147 68.147h181.798c37.576 0 68.147-30.571 68.147-68.147V153.388c.001-8.284-6.715-15-14.999-15z"
                data-original="#000000" />
        </svg>
    </button>
    <button title="Delete" class="cursor-pointer " onclick="deleteitem(${index})">
        <svg xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5 fill-red-500 hover:fill-red-700" viewBox="0 0 24 24">
            <path
                d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"
                data-original="#000000" />
            <path
                d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"
                data-original="#000000" />
        </svg>
    </button>
</div>
</td>


`
    }

  }
}



read();
// clearLocalStorage();

searcher.addEventListener('keyup', () => {
  searchItem(searcher.value);
});

