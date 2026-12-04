export default class FormValidator {
  constructor(config, form) {
    this._config = config;
    this._form = form;
    this._inputs = [...this._form.querySelectorAll(this._config.inputSelector)];
    this._submitButton = this._form.querySelector(
      this._config.submitButtonSelector,
    );
  }

  #showInputError(input) {
    const errorElement = input.parentElement.querySelector(
      this._config.errorSelector,
    );

    input.classList.add(this._config.inputErrorClass);
    errorElement.classList.add(this._config.errorVisibleClass);
    errorElement.textContent = input.validationMessage;
  }

  #hideInputError(input) {
    const errorElement = input.parentElement.querySelector(
      this._config.errorSelector,
    );

    input.classList.remove(this._config.inputErrorClass);
    errorElement.classList.remove(this._config.errorVisibleClass);
    errorElement.textContent = "";
  }

  #checkInputValidity(input) {
    if (input.validity.valid) {
      this.#hideInputError(input);
    } else {
      this.#showInputError(input);
    }
  }

  #toggleButtonState() {
    const hasInvalidInput = this._inputs.some((input) => !input.validity.valid);

    this._submitButton.disabled = hasInvalidInput;
    this._submitButton.classList.toggle(
      this._config.inactiveButtonClass,
      hasInvalidInput,
    );
  }

  #handleInput(event) {
    this.#checkInputValidity(event.target);
    this.#toggleButtonState();
  }

  #setEventListeners() {
    this._inputs.forEach((input) => {
      input.addEventListener("input", (event) => this.#handleInput(event));
    });

    this.#toggleButtonState();
  }

  setEventListeners() {
    this.#setEventListeners();
  }

  updateSubmitButtonState() {
    this.#toggleButtonState();
  }
}
