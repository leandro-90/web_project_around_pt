import Popup from "./Popup.js";

export default class PopupWithForm extends Popup {
  constructor(handleFormSubmit, popupSelector) {
    super(popupSelector);
    this._handleFormSubmit = handleFormSubmit;
    this._form = this._popup.querySelector(".popup__form");
  }

  _getInputValues() {
    const formData = {};

    [...this._form.elements].forEach((input) => {
      if (input.name) {
        formData[input.name] = input.value;
      }
    });

    return formData;
  }

  setEventListeners() {
    super.setEventListeners();
    this._form.addEventListener("submit", (event) => {
      event.preventDefault();
      this._handleFormSubmit(this._getInputValues());
      this.close();
    });
  }

  close() {
    super.close();
    this._form.reset();
    this._form.querySelectorAll(".popup__input").forEach((input) => {
      input.classList.remove("popup__input_type_error");
      const errorElement = input.parentElement.querySelector(".popup__error");

      if (errorElement) {
        errorElement.classList.remove("popup__error_visible");
        errorElement.textContent = "";
      }
    });

    const submitButton = this._form.querySelector(".popup__button");
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.classList.add("popup__button_disabled");
    }
  }
}
