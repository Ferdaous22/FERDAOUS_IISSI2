"use strict";

import { parseHTML } from "../utils/parseHTML.js";

const bookRenderer = {

    asCard: function (book) {

        let html = `
                        <div class="col-md-4 mt-3">

                            <div class="card bg-light text-center">
                            
                                    <img src="${book.imageUrl}" alt="Portada del libro" class="img-fluid">

                                <div class="card-body">

                                    <p class="title">Título: ${book.title}</p>
                                    <p class="author">Autor: ${book.author}</p>
                                    <p class="releaseDate">Fecha de salida: ${book.releaseDate}</p>
                                    <p class="numPages">Número de páginas: ${book.numPages}</p>
                                    <a href="createbook.html?bookId=${book.bookId}">
                                        <button class="btn btn-primary">Editar</button>
                                    </a>
                                </div>

                            </div>
                        </div>

        `;

        let card = parseHTML(html);

        return card;

    }

}


export { bookRenderer };





