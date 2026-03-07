package com.foodcal.repository;

import com.foodcal.entity.MenuDetail;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface MenuDetailRepository extends JpaRepository<MenuDetail, Long> {
    @Query("SELECT md FROM MenuDetail md JOIN FETCH md.food WHERE md.menuType.menuTypeId = :menuTypeId")
    List<MenuDetail> findByMenuTypeId(@Param("menuTypeId") Long menuTypeId);

    @Modifying
    @Transactional
    @Query("DELETE FROM MenuDetail md WHERE md.menuType.menuTypeId = :menuTypeId")
    void deleteByMenuTypeId(@Param("menuTypeId") Long menuTypeId);
}
