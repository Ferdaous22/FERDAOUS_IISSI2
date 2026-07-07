"use strict";

import{parseHTML} from "../utils/parseHTML.js";

const teamR = {

    teamRenderer: async function (team) {

        let html = `
                    <tr>
                        <td> <img src="${team.photoURL}" alt="escudo del equipo" class="foto-escudo"> </td>
                        <td>${team.name}</td>
                        <td>${team.president}</td>
                        <td>${team.fieldCapacity}</td>
                        <td>${team.foundationDate}</td>
                    </tr>`;
    return html;
    }

}

export {teamR};