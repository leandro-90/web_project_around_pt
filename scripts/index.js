import Card from "./Card.js";
import FormValidator from "./FormValidator.js";
import {
  clearPopupForm,
  closeModal,
  openModal,
  setPopupEventListeners,
} from "./utils.js";

const initialCards = [
  {
    name: "Vale de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montanhas Carecas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional da Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorSelector: ".popup__error",
  errorVisibleClass: "popup__error_visible",
};

const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const nameInput = document.querySelector(".popup__input_type_name");
const descriptionInput = document.querySelector(
  ".popup__input_type_description",
);
const editPopup = document.querySelector("#edit-popup");
const editProfileButton = document.querySelector(".profile__edit-button");
const editProfileForm = document.querySelector("#edit-profile-form");
const editProfileValidator = new FormValidator(
  validationConfig,
  editProfileForm,
);
const newCardPopup = document.querySelector("#new-card-popup");
const newCardButton = document.querySelector(".profile__add-button");
const newCardForm = document.querySelector("#new-card-form");
const newCardValidator = new FormValidator(validationConfig, newCardForm);
const cardTemplateSelector = "#card-template";
const cardsList = document.querySelector(".cards__list");
const popups = [...document.getElementsByClassName("popup")];

function fillProfileForm() {
  nameInput.value = profileTitle.textContent;
  descriptionInput.value = profileDescription.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();
  editProfileValidator.updateSubmitButtonState();
  openModal(editPopup);
}

function handleOpenNewCardModal() {
  clearPopupForm(newCardPopup);
  openModal(newCardPopup);
}

function handleProfileFormSubmit(event) {
  event.preventDefault();

  profileTitle.textContent = nameInput.value;
  profileDescription.textContent = descriptionInput.value;
  closeModal(editPopup);
}

function renderCard(data, container) {
  const card = new Card(data, cardTemplateSelector);
  container.prepend(card.getCardElement());
}

function handleCardFormSubmit(event) {
  event.preventDefault();

  const cardForm = event.target;
  renderCard(
    {
      name: cardForm.elements["place-name"].value,
      link: cardForm.elements.link.value,
    },
    cardsList,
  );
  closeModal(newCardPopup);
}

editProfileButton.addEventListener("click", handleOpenEditModal);
editProfileForm.addEventListener("submit", handleProfileFormSubmit);

newCardButton.addEventListener("click", handleOpenNewCardModal);
newCardForm.addEventListener("submit", handleCardFormSubmit);

initialCards.forEach((card) => renderCard(card, cardsList));

editProfileValidator.setEventListeners();
newCardValidator.setEventListeners();
popups.forEach(setPopupEventListeners);
