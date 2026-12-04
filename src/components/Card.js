export default class Card {
  constructor(data, templateSelector, handleCardClick) {
    this._name = data.name;
    this._link = data.link;
    this._templateSelector = templateSelector;
    this._handleCardClick = handleCardClick;
  }

  #generateCardElement() {
    const template = document.querySelector(this._templateSelector);
    const cardElement = template.content.querySelector(".card").cloneNode(true);
    const cardImage = cardElement.querySelector(".card__image");

    cardImage.src = this._link;
    cardImage.alt = this._name;
    cardElement.querySelector(".card__title").textContent = this._name;

    return cardElement;
  }

  #handleLikeButtonClick(event) {
    event.currentTarget.classList.toggle("card__like-button_is-active");
  }

  #handleDeleteButtonClick(event) {
    event.currentTarget.closest(".card").remove();
  }

  #setEventListeners(cardElement) {
    cardElement
      .querySelector(".card__like-button")
      .addEventListener("click", this.#handleLikeButtonClick);
    cardElement
      .querySelector(".card__delete-button")
      .addEventListener("click", this.#handleDeleteButtonClick);
    cardElement
      .querySelector(".card__image")
      .addEventListener("click", () =>
        this._handleCardClick(this._link, this._name),
      );
  }

  getCardElement() {
    const cardElement = this.#generateCardElement();
    this.#setEventListeners(cardElement);
    return cardElement;
  }
}
