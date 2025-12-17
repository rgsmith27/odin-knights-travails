const knightMoves = (start, end) => {
    const moves = [
        [2,1], [2,-1], [-2,1], [-2,-1],
        [1,2], [1,-2], [-1,2], [-1,-2]
    ];
    const [endx,endy] = end;

    const isValid = ([x,y]) => x > -1 && x < 8 && y > -1 && y < 8;

    const queue = [[start, [start]]];
    const visited = new Set();
    let positionFound = false;
    visited.add(start.toString());

    while(!positionFound){
        const [current, path] = queue.shift();
        const [x,y] = current;
        if(x == endx && y == endy){
            return path;
        }

        for(const [dx,dy] of moves){
            const newPos = [x + dx, y + dy];
            const posString = newPos.toString();
            if(isValid(newPos) && !visited.has(posString)){
                visited.add(posString);
                queue.push([newPos, [...path, newPos]]);
            }
        }
    }
    return null;
};

export{knightMoves}