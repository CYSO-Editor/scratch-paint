import log from '../log/log';

const CHANGE_RECT_RADIUS = 'scratch-paint/rect-mode/CHANGE_RECT_RADIUS';
const initialState = 0;

const reducer = function (state, action) {
    if (typeof state === 'undefined') state = initialState;
    switch (action.type) {
    case CHANGE_RECT_RADIUS:
        if (isNaN(action.radius) || action.radius < 0) {
            log.warn(`Invalid rect radius: ${action.radius}`);
            return state;
        }
        return action.radius;
    default:
        return state;
    }
};

const changeRectRadius = function (radius) {
    return {
        type: CHANGE_RECT_RADIUS,
        radius: radius
    };
};

export {
    reducer as default,
    changeRectRadius
};
