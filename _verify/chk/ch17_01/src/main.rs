#![allow(dead_code, unused)]
fn main() {
    #[test]
    fn grand_total_adds_everything() {
        assert_eq!(grand_total(&sample()), 157);
    }

}
