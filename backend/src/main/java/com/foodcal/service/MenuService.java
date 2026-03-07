package com.foodcal.service;

import com.foodcal.dto.*;
import com.foodcal.entity.*;
import com.foodcal.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class MenuService {

    @Autowired
    private MenuTypeRepository menuTypeRepository;

    @Autowired
    private MenuDetailRepository menuDetailRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FoodRepository foodRepository;

    public List<MenuTypeDTO> getAllMenuTypes() {
        return menuTypeRepository.findAll().stream()
                .map(this::convertToMenuTypeDTO)
                .collect(Collectors.toList());
    }

    public MenuTypeDTO getRecommendedMenu(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));

        float userBmi = user.getBmi();

        MenuType menuType = menuTypeRepository.findByBmiRange(userBmi)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy thực đơn phù hợp với BMI của bạn"));

        return convertToMenuTypeDTO(menuType);
    }

    public MenuDetailDTO getMenuDetails(Long menuTypeId) {
        MenuType menuType = menuTypeRepository.findById(menuTypeId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy loại thực đơn"));

        List<MenuDetail> details = menuDetailRepository.findByMenuTypeId(menuTypeId);

        // Nhóm theo meal session
        Map<String, List<MenuDetailDTO.MealItem>> groupedMeals = details.stream()
                .collect(Collectors.groupingBy(
                        MenuDetail::getMealSession,
                        Collectors.mapping(detail -> {
                            MenuDetailDTO.MealItem item = new MenuDetailDTO.MealItem();
                            item.setFoodId(detail.getFood().getFoodId());
                            item.setFoodName(detail.getFood().getName());
                            item.setImageUrl(detail.getFood().getImageUrl());
                            item.setQuantity(detail.getQuantity());
                            item.setUnit(detail.getFood().getUnit());
                            item.setCalories(detail.getFood().getCalories() * detail.getQuantity());
                            return item;
                        }, Collectors.toList())));

        MenuDetailDTO dto = new MenuDetailDTO();
        dto.setMenuTypeId(menuType.getMenuTypeId());
        dto.setMenuName(menuType.getMenuName());
        dto.setAdviceText(menuType.getAdviceText());
        dto.setBreakfast(groupedMeals.getOrDefault("Sáng", new ArrayList<>()));
        dto.setLunch(groupedMeals.getOrDefault("Trưa", new ArrayList<>()));
        dto.setDinner(groupedMeals.getOrDefault("Tối", new ArrayList<>()));

        return dto;
    }

    public ShoppingListDTO generateShoppingList(Long menuTypeId) {
        MenuType menuType = menuTypeRepository.findById(menuTypeId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy loại thực đơn"));

        List<MenuDetail> details = menuDetailRepository.findByMenuTypeId(menuTypeId);

        // Nhóm theo food và tính tổng số lượng
        Map<Long, ShoppingListDTO.ShoppingItem> itemMap = new HashMap<>();

        for (MenuDetail detail : details) {
            Long foodId = detail.getFood().getFoodId();

            if (itemMap.containsKey(foodId)) {
                ShoppingListDTO.ShoppingItem item = itemMap.get(foodId);
                item.setQuantity(item.getQuantity() + detail.getQuantity());
            } else {
                ShoppingListDTO.ShoppingItem item = new ShoppingListDTO.ShoppingItem();
                item.setFoodId(foodId);
                item.setFoodName(detail.getFood().getName());
                item.setQuantity(detail.getQuantity());
                item.setUnit(detail.getFood().getUnit());
                itemMap.put(foodId, item);
            }
        }

        ShoppingListDTO dto = new ShoppingListDTO();
        dto.setMenuTypeId(menuType.getMenuTypeId());
        dto.setMenuName(menuType.getMenuName());
        dto.setItems(new ArrayList<>(itemMap.values()));

        return dto;
    }

    private MenuTypeDTO convertToMenuTypeDTO(MenuType menuType) {
        MenuTypeDTO dto = new MenuTypeDTO();
        dto.setMenuTypeId(menuType.getMenuTypeId());
        dto.setMenuName(menuType.getMenuName());
        dto.setBmiMin(menuType.getBmiMin());
        dto.setBmiMax(menuType.getBmiMax());
        dto.setAdviceText(menuType.getAdviceText());
        return dto;
    }

    // Admin Methods
    public MenuTypeDTO createMenuType(CreateMenuTypeRequest request) {
        MenuType menuType = new MenuType();
        menuType.setMenuName(request.getMenuName());
        menuType.setBmiMin(request.getBmiMin());
        menuType.setBmiMax(request.getBmiMax());
        menuType.setAdviceText(request.getAdviceText());

        menuType = menuTypeRepository.save(menuType);
        return convertToMenuTypeDTO(menuType);
    }

    public MenuTypeDTO updateMenuType(Long id, CreateMenuTypeRequest request) {
        MenuType menuType = menuTypeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy loại thực đơn"));

        menuType.setMenuName(request.getMenuName());
        menuType.setBmiMin(request.getBmiMin());
        menuType.setBmiMax(request.getBmiMax());
        menuType.setAdviceText(request.getAdviceText());

        menuType = menuTypeRepository.save(menuType);
        return convertToMenuTypeDTO(menuType);
    }

    public void deleteMenuType(Long id) {
        if (!menuTypeRepository.existsById(id)) {
            throw new RuntimeException("Không tìm thấy loại thực đơn");
        }
        // Delete all menu details first
        menuDetailRepository.deleteByMenuTypeId(id);
        menuTypeRepository.deleteById(id);
    }

    public AdminMenuDetailDTO addMenuDetail(CreateMenuDetailRequest request) {
        MenuType menuType = menuTypeRepository.findById(request.getMenuTypeId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy loại thực đơn"));

        Food food = foodRepository.findById(request.getFoodId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy thực phẩm"));

        MenuDetail menuDetail = new MenuDetail();
        menuDetail.setMenuType(menuType);
        menuDetail.setFood(food);
        menuDetail.setMealSession(request.getMealSession());
        menuDetail.setQuantity(request.getQuantity());

        menuDetail = menuDetailRepository.save(menuDetail);
        return convertToAdminMenuDetailDTO(menuDetail);
    }

    public AdminMenuDetailDTO updateMenuDetail(Long id, CreateMenuDetailRequest request) {
        MenuDetail menuDetail = menuDetailRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy chi tiết thực đơn"));

        Food food = foodRepository.findById(request.getFoodId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy thực phẩm"));

        menuDetail.setFood(food);
        menuDetail.setMealSession(request.getMealSession());
        menuDetail.setQuantity(request.getQuantity());

        menuDetail = menuDetailRepository.save(menuDetail);
        return convertToAdminMenuDetailDTO(menuDetail);
    }

    public void deleteMenuDetail(Long id) {
        if (!menuDetailRepository.existsById(id)) {
            throw new RuntimeException("Không tìm thấy chi tiết thực đơn");
        }
        menuDetailRepository.deleteById(id);
    }

    public List<AdminMenuDetailDTO> getMenuDetailsForAdmin(Long menuTypeId) {
        List<MenuDetail> details = menuDetailRepository.findByMenuTypeId(menuTypeId);
        return details.stream()
                .map(this::convertToAdminMenuDetailDTO)
                .collect(Collectors.toList());
    }

    private AdminMenuDetailDTO convertToAdminMenuDetailDTO(MenuDetail menuDetail) {
        AdminMenuDetailDTO dto = new AdminMenuDetailDTO();
        dto.setDetailId(menuDetail.getDetailId());
        dto.setMenuTypeId(menuDetail.getMenuType().getMenuTypeId());
        dto.setFoodId(menuDetail.getFood().getFoodId());
        dto.setFoodName(menuDetail.getFood().getName());
        dto.setMealSession(menuDetail.getMealSession());
        dto.setQuantity(menuDetail.getQuantity());
        dto.setUnit(menuDetail.getFood().getUnit());
        return dto;
    }
}
