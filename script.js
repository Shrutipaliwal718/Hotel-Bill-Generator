function booking() {
    const name = document.getElementById("name");
    const contact = document.getElementById("contact");
    const age = document.getElementById("age");
    const address = document.getElementById("address");
    const gender = document.getElementById("gender");
    const room = document.getElementById("room");
    const days = document.getElementById("days");

    const show_name = document.getElementById("show_name");
    const show_contact = document.getElementById("show_contact");
    const show_age = document.getElementById("show_age");
    const show_room = document.getElementById("show_room");
    const show_days = document.getElementById("show_days");
    const show_amount = document.getElementById("show_amount");
    const show_total = document.getElementById("show_total");

    const name_value = name.value;
    const contact_value = contact.value;
    const age_value = age.value;
    const address_value = address.value;
    const gender_value = gender.value;
    const room_value = room.value;
    const days_value = days.value;


    const result = (room_value == "bronze") ? days_value * 2000 : (room_value == "silver") ? days_value * 3000 : (room_value == "gold") ? days_value * 5000 : 0;

    show_name.textContent = name_value;
    show_contact.textContent = contact_value;
    show_age.textContent = age_value;
    show_room.textContent = room_value;
    show_days.textContent = days_value;
    show_amount.textContent = result;
    show_total.textContent = result * 1.18;


    name.value = "";
    contact.value = "";
    age.value = "";
    address.value = "";
    gender.value = "";
    room.value = "";
    days.value = "";
}

function PrintContent() {
    const final_print = document.getElementById("final_print").innerHTML;
    const original = document.body.innerHTML;
    document.body.innerHTML = final_print;

    window.print()
    document.body.innerHTML = original;

}