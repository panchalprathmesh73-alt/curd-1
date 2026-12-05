
const cl = console.log;


const transportForm = document.getElementById('transportForm');

const vnameControl = document.getElementById('vname');
const vnumberControl = document.getElementById('vnumber');
const vtypeControl = document.getElementById('vtype');
const dnameControl = document.getElementById('dname');
const contactControl = document.getElementById('contact');
const sourceControl = document.getElementById('source');
const destinationControl = document.getElementById('destination');
const jdateControl = document.getElementById('jdate');

const submitbtn = document.getElementById('submitbtn');
const updatebtn = document.getElementById('updatebtn');

const transport = document.getElementById('transport');




const defaultTransportArr = [

    {
        transportId: 101,
        vname: "Tata Bus",
        vnumber: "MH24AB1234",
        vtype: "Bus",
        dname: "Amit Sharma",
        contact: "9876543210",
        source: "Latur",
        destination: "Pune",
        jdate: "2026-12-05"
    },

    {
        transportId: 102,
        vname: "Ashok Leyland",
        vnumber: "MH24CD2345",
        vtype: "Truck",
        dname: "Rahul Patil",
        contact: "9876543211",
        source: "Udgir",
        destination: "Mumbai",
        jdate: "2026-12-06"
    },

    {
        transportId: 103,
        vname: "Maruti Swift",
        vnumber: "MH24EF3456",
        vtype: "Car",
        dname: "Vikas More",
        contact: "9876543212",
        source: "Latur",
        destination: "Nanded",
        jdate: "2026-12-07"
    },

    {
        transportId: 104,
        vname: "Force Traveller",
        vnumber: "MH24GH4567",
        vtype: "Van",
        dname: "Suresh Kale",
        contact: "9876543213",
        source: "Udgir",
        destination: "Solapur",
        jdate: "2026-12-08"
    },

    {
        transportId: 105,
        vname: "Tata Ace",
        vnumber: "MH24IJ5678",
        vtype: "Truck",
        dname: "Rajesh Pawar",
        contact: "9876543214",
        source: "Pune",
        destination: "Latur",
        jdate: "2026-12-09"
    },

    {
        transportId: 106,
        vname: "School Bus",
        vnumber: "MH24KL6789",
        vtype: "Bus",
        dname: "Prakash Jadhav",
        contact: "9876543215",
        source: "Latur",
        destination: "Ausa",
        jdate: "2026-12-10"
    },

    {
        transportId: 107,
        vname: "Hyundai i20",
        vnumber: "MH24MN7890",
        vtype: "Car",
        dname: "Anil Deshmukh",
        contact: "9876543216",
        source: "Nanded",
        destination: "Udgir",
        jdate: "2026-12-11"
    }

];



const STORAGE_KEY = "transportArr";

let transportArr = JSON.parse(
    localStorage.getItem(STORAGE_KEY)
);

if (!Array.isArray(transportArr)) {

    transportArr = defaultTransportArr;

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transportArr)
    );

}


function saveData() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transportArr)
    );

}


function createtable(arr) {

    let result = "";

    arr.forEach((trans, i) => {

        result += `
            <tr>
                <td>${i + 1}</td>
                <td>${trans.transportId}</td>
                <td>${trans.vname}</td>
                <td>${trans.vnumber}</td>
                <td>${trans.vtype}</td>
                <td>${trans.dname}</td>
                <td>${trans.contact}</td>
                <td>${trans.source}</td>
                <td>${trans.destination}</td>
                <td>${trans.jdate}</td>

                <td>
                    <button class="btn btn-sm btn-warning"
                        data-id="${trans.transportId}"
                        onclick="onEdit(this)">
                        Edit
                    </button>
                </td>

                <td>
                    <button class="btn btn-sm btn-danger"
                        data-id="${trans.transportId}"
                        onclick="onRemove(this)">
                        Remove
                    </button>
                </td>
            </tr>
        `;

    });

    transport.innerHTML = result;

}

createtable(transportArr);


function onhandlebtnsub(trans) {

    trans.preventDefault();

    let transportObj = {

        transportId: Date.now().toString(),

        vname: vnameControl.value,
        vnumber: vnumberControl.value,
        vtype: vtypeControl.value,
        dname: dnameControl.value,
        contact: contactControl.value,
        source: sourceControl.value,
        destination: destinationControl.value,
        jdate: jdateControl.value

    };

    transportArr.unshift(transportObj);

    saveData();

    createtable(transportArr);

    transportForm.reset();

}



function onEdit(eva) {

    let edit_ID = eva.getAttribute('data-id');

    let edit_OBJ = transportArr.find(
        trans => trans.transportId == edit_ID
    );

    if (!edit_OBJ) return;

    vnameControl.value = edit_OBJ.vname;
    vnumberControl.value = edit_OBJ.vnumber;
    vtypeControl.value = edit_OBJ.vtype;
    dnameControl.value = edit_OBJ.dname;
    contactControl.value = edit_OBJ.contact;
    sourceControl.value = edit_OBJ.source;
    destinationControl.value = edit_OBJ.destination;
    jdateControl.value = edit_OBJ.jdate;

    transportForm.setAttribute('edit-id', edit_ID);

    submitbtn.classList.add('d-none');

    updatebtn.classList.remove('d-none');

}


function onhandlebtn() {

    let update_ID = transportForm.getAttribute('edit-id');

    let update_OBJ = {

        transportId: update_ID,

        vname: vnameControl.value,
        vnumber: vnumberControl.value,
        vtype: vtypeControl.value,
        dname: dnameControl.value,
        contact: contactControl.value,
        source: sourceControl.value,
        destination: destinationControl.value,
        jdate: jdateControl.value

    };

    let getindex = transportArr.findIndex(
        trans => trans.transportId == update_ID
    );

    transportArr[getindex] = update_OBJ;

    saveData();

    createtable(transportArr);

    transportForm.reset();

    transportForm.removeAttribute('edit-id');

    submitbtn.classList.remove('d-none');

    updatebtn.classList.add('d-none');

}



function onRemove(ele) {

    let getconfirm = confirm(`Are you sure ?`);

    if (getconfirm) {

        let remove_ID = ele.getAttribute('data-id');

        let removeindex = transportArr.findIndex(
            trans => trans.transportId == remove_ID
        );

        transportArr.splice(removeindex, 1);

        saveData();

        createtable(transportArr);

    }

}




transportForm.addEventListener('submit', onhandlebtnsub);

updatebtn.addEventListener('click', onhandlebtn);
