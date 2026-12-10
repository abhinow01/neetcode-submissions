class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    sortArray(nums) {
        let min = nums[0];
        let max = nums[0];
        for(const num of nums){
            min = Math.min(num,min);
            max = Math.max(num , max);
        }
        let count = new Array(max-min+1).fill(0);
        for(const num of nums){
            count[num-min]++;
        }
        let result = [];

        for (let i = 0; i < count.length; i++) {
            for (let j = 0; j < count[i]; j++) {
                result.push(i + min);
            }
        }
        return result ;
    }
}
