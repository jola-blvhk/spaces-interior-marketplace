import { useAppDispatch } from "@/redux";
import { notificationActions, Toast } from "@/redux/notification-slice";

const useToast = () => {
  const dispatch = useAppDispatch();
  const showToast = (toast: Omit<Toast, "id">) =>
    dispatch(notificationActions.showToast(toast));

  return {
    showToast,
    // For features that need the backend. Remove each call once it works.
    showComingSoon: (feature: string) =>
      showToast({
        type: "info",
        title: `${feature} coming soon`,
        message: "We are still building this part of Spaces.",
        group: "coming-soon",
      }),
  };
};

export default useToast;
