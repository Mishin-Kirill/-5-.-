const CONFIG = {
    INTERVAL_TIME: 1500,

    COLORS: {
        RED: "red",
        BLACK: "black"
    },

    GAME: {
        WIDTH: 600,
        HEIGHT: 400,
        FIGURE_SIZE: 40
    },

    Z_INDEX: {
        DRAGGING: 1000,
        DEFAULT: 1
    }
};

const DEL = 2;
const RANDOM = 0.5;

const state = {
    redCount: 0,
    blackCount: 0,
    totalCount: 0
};

/*
 * статистика
 * @returns {undefined}
 */
function updateStats() {
    $("#redCount").text(state.redCount);
    $("#blackCount").text(state.blackCount);
    $("#total").text(state.totalCount);
}

/* 
 *создание фигур
 */
function createFigure() {
    const isRed = Math.random() > RANDOM;
    const color = isRed ? CONFIG.COLORS.RED : CONFIG.COLORS.BLACK;

    const maxTop = CONFIG.GAME.HEIGHT - CONFIG.GAME.FIGURE_SIZE;
    const maxLeft = CONFIG.GAME.WIDTH - CONFIG.GAME.FIGURE_SIZE;

    const figure = $("<div></div>")
        .addClass("figure")
        .addClass(color)
        .css({
            position: "absolute",
            top: Math.random() * maxTop,
            left: Math.random() * maxLeft
        });

    figure.draggable({
        containment: "#game",
        scroll: false,
        cursorAt: {
            top: CONFIG.GAME.FIGURE_SIZE / DEL,
            left: CONFIG.GAME.FIGURE_SIZE / DEL
        },

        start: function () {
            $(this).css("z-index", CONFIG.Z_INDEX.DRAGGING);
        },

        stop: function () {
            $(this).css("z-index", CONFIG.Z_INDEX.DEFAULT);
        }
    });

    $("#game").append(figure);

    state.totalCount++;
    updateStats();
}

/*
 * удаление фигур
 * @returns {undefined}
 */

function removeFigure($el) {
    $el.remove();
    state.totalCount--;
    updateStats();
}

/* 
 * контейнеры
 */
function initDropZones() {
    $("#redZone").droppable({
        drop: function (event, ui) {
            if (ui.draggable.hasClass(CONFIG.COLORS.RED)) {
                state.redCount++;
                removeFigure(ui.draggable);
            }
        }
    });

    $("#blackZone").droppable({
        drop: function (event, ui) {
            if (ui.draggable.hasClass(CONFIG.COLORS.BLACK)) {
                state.blackCount++;
                removeFigure(ui.draggable);
            }
        }
    });
}

/*
*запуск программы
*/
$(document).ready(function () {
    initDropZones();
    setInterval(createFigure, CONFIG.INTERVAL_TIME);
});