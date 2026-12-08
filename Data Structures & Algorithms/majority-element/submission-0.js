class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let map = new Map();
        for(let i=0;i<nums.length;i++){
                map.set(nums[i] ,(map.get(nums[i]) || 0) + 1 )
        }
        let maxElement = [...map].filter(([key,freq])=>freq>Math.floor(nums.length/2))
        return maxElement[0][0];

    }
}
