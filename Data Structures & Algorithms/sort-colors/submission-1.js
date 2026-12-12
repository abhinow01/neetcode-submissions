class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        let mid = 0;
        let low = 0;
        let high = nums.length - 1;
        let temp;
        while(mid <=high){
            if(nums[mid] === 0){
                temp = nums[low];
                nums[low] = nums[mid];
                nums[mid] = temp;
                low++;
                mid++;
            }
            else if(nums[mid] === 1){
                mid++;
            } else if(nums[mid] === 2){
                temp = nums[mid];
                nums[mid] = nums[high];
                nums[high] = temp;
                high--;

            }

        }
    }
}
