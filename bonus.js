/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    let result ="";
    for(let i=0;i<strs[0].length;i++){
        for(let l =1;l<strs.length;l++){
            if(strs[0][i]===strs[l][i]){
                if(l===strs.length-1){
                    result+=strs[l][i];
                }

            }else{
                break;
            }

        }
    }
    return result;
};
