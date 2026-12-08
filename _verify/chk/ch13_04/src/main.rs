#![allow(dead_code, unused)]
#[cfg(test)]
mod tests {
    use super::*;

    fn sample() -> Vec<Expense> {
        vec![
            Expense {
                id: 1,
                title: "ข้าวมันไก่".to_string(),
                amount: 50,
                category: Category::Food,
            },
            Expense {
                id: 2,
                title: "กาแฟ".to_string(),
                amount: 65,
                category: Category::Food,
            },
        ]
    }

    #[test]
    fn parse_known_category() {
        assert_eq!(parse_category("food"), Ok(Category::Food));
        assert_eq!(parse_category(" อาหาร "), Ok(Category::Food));
    }

    #[test]
    fn parse_unknown_category() {
        assert!(parse_category("หวย").is_err());
    }

    #[test]
    fn total_food() {
        let totals = total_by_category(&sample());
        assert_eq!(totals.get(&Category::Food), Some(&115));
        assert_eq!(totals.get(&Category::Bills), None);
    }
}


fn main() {}
