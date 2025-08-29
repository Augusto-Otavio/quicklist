  const input = document.querySelector("input")
  const form = document.getElementById("form-item")
  const items = document.querySelectorAll(".item")
  const list = document.querySelector(".list")
  const close = document.querySelector(".display-none")
  const iconClose = document.querySelector(".close")

  for (const existingItem of items) {
      const checkbox = existingItem.querySelector('input[type="checkbox"]');
      const iconTrash = existingItem.querySelector('.remove');
      if( checkbox && iconTrash) {
        removeItem(existingItem, iconTrash, checkbox);
      }
  }

  function getContentInput() {
    let valor = ""
    input.addEventListener("input", () => {
      valor = input.value
    });

    return () => valor;
  }

  function insertNewItem(contentInput) {
    form.addEventListener("submit", (event) => {
       event.preventDefault();

      const currentValue = contentInput()

      if (currentValue.trim().length < 1) {
        alert("Campo obrigátorio para preenchimento!")

        return; 
      }

      let item = document.createElement("div")
      item.classList.add("item")

      let choose = document.createElement("div")
      choose.classList.add("choose")

      let checkboxImage = document.createElement("div")
      checkboxImage.classList.add("checkbox-image")

      let inputCheckbox = document.createElement("input")
      inputCheckbox.setAttribute("type", "checkbox")
      const safeId = currentValue.toLowerCase().replace(/\s+/g, "-")
      inputCheckbox.setAttribute("id", safeId)
      inputCheckbox.setAttribute("name", safeId)

      let span = document.createElement("span")
      span.textContent = currentValue
      
      let iconTrash = document.createElement("img")
      iconTrash.setAttribute("src", "icons/trash.svg")
      iconTrash.setAttribute("alt", "Ícone de lixo")
      iconTrash.classList.add("remove")

      choose.append(checkboxImage)
      choose.append(inputCheckbox)
      
      item.append(choose)
      item.append(span)
      item.append(iconTrash)

      list.append(item)

      input.value = ""

      removeItem(item, iconTrash, inputCheckbox)
    });

  }

    function removeItem(item, iconTrash, checkbox) {
    iconTrash.addEventListener("click", () => {
      if(checkbox.checked) {
        item.remove();
        messageAlert(close, iconClose)
      } else {
        alert("Marque o checkbox antes de remover!")
      }
    });
  }

  function messageAlert(close, iconClose) {
    close.classList.remove("display-none");

    setTimeout(() => {
      close.classList.add("display-none")
    }, 3000);
    
    iconClose.addEventListener("click", () => {
      close.classList.add("display-none")
    })
  }

  const contentInput = getContentInput()
  insertNewItem(contentInput)

