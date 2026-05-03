package com.example.backend.repository;

import com.example.backend.model.StockPrice;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StockPriceRepository extends JpaRepository<StockPrice, Long> {
    List<StockPrice> findBySymbolOrderByDateAsc(String symbol);
    boolean existsBySymbol(String symbol);
}
