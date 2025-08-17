let form = document.querySelector("form");

let ul = document.querySelector("ul");

let li = document.querySelector("li");

let select = document.querySelector("select");

let textarea = document.querySelector("textarea");

// Add Feedback

const addFeedback = (e) => {
  e.preventDefault();
  let li = document.createElement("li");
  let h1 = document.createElement("h1");
  let p = document.createElement("p");
  let dltBtn = document.createElement("button");
  h1.innerText = "Rating : " + select.value;
  p.innerText = "Review : " + textarea.value;
  dltBtn.innerText = " Delete";
  li.className = "list-group-item my-1";
  dltBtn.className = "btn btn-danger btn-sm rounded-0 float-end";

  li.appendChild(h1);
  li.appendChild(p);
  li.appendChild(dltBtn);

  ul.appendChild(li);

  form.reset();
};

form.addEventListener("submit", addFeedback);

const removeFeedback = (e) => {
  if (e.target.className.includes("btn-danger")) {
    if (window.confirm("Are you Sure")) {
      ul.removeChild(e.target.parentElement);
    }
  }
};

ul.addEventListener("click", removeFeedback);
