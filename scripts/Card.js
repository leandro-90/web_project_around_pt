import { openModal } from "./utils.js";

export default class Card {
  constructor(data, templateSelector) {
    this._name = data.name;
    this._link = data.link;
    this._templateSelector = templateSelector;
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

  #handleImageClick() {
    const imagePopup = document.querySelector("#image-popup");
    const popupImage = imagePopup.querySelector(".popup__image");
    const popupCaption = imagePopup.querySelector(".popup__caption");

    popupImage.src = this._link;
    popupImage.alt = this._name;
    popupCaption.textContent = this._name;
    openModal(imagePopup);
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
      .addEventListener("click", () => this.#handleImageClick());
  }

  getCardElement() {
    const cardElement = this.#generateCardElement();
    this.#setEventListeners(cardElement);
    return cardElement;
  }
}
