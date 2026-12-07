
class Solution {
    removeElement(nums, val) {
        let k = nums.length;
        let index = 0;

        while (index < nums.length) {
            if (nums[index] === val) {
                nums.splice(index, 1);
                k--;
            } else {
                index++;
            }
        }

        return k;
    }
}
