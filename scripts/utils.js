function handleEscapeKeydown(event) {
  if (event.key === "Escape") {
    const openPopup = document.querySelector(".popup_is-opened");

    if (openPopup) {
      closeModal(openPopup);
    }
  }
}

export function openModal(modal) {
  modal.classList.add("popup_is-opened");
  document.addEventListener("keydown", handleEscapeKeydown);
}

export function clearPopupForm(popup) {
  const form = popup.querySelector(".popup__form");

  if (!form) {
    return;
  }

  form.reset();
  form.querySelectorAll(".popup__input").forEach((input) => {
    const errorElement = input.parentElement.querySelector(".popup__error");

    input.classList.remove("popup__input_type_error");
    errorElement.classList.remove("popup__error_visible");
    errorElement.textContent = "";
  });
  const submitButton = form.querySelector(".popup__button");
  submitButton.disabled = true;
  submitButton.classList.add("popup__button_disabled");
}

export function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
  document.removeEventListener("keydown", handleEscapeKeydown);
  clearPopupForm(modal);
}

function handlePopupOverlayClick(event, popup) {
  if (event.target === popup) {
    closeModal(popup);
  }
}

function handlePopupCloseButtonClick(popup) {
  closeModal(popup);
}

export function setPopupEventListeners(popup) {
  popup
    .querySelector(".popup__close")
    .addEventListener("click", () => handlePopupCloseButtonClick(popup));

  popup.addEventListener("click", (event) =>
    handlePopupOverlayClick(event, popup),
  );
}
