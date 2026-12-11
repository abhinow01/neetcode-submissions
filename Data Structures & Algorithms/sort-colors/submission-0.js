class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums){
        let min = nums[0] ;
        let max = nums[0] ; 

        for (const num of nums) 
        {
        min = Math.min(min,num);
        max = Math.max(max,num);
        }
        let count = new Array(max-min + 1).fill(0);
        for(const num of nums){
        count[num-min]++
        }
        let index = 0
        for(let i=0;i<count.length;i++){
        for(let j=0;j<count[i];j++){
        nums[index]= i + min;
        index++;
        }
        }
    
        }
    }

