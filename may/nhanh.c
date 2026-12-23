/* Hai vòng lặp chạy cho mọi điểm ảnh của mọi khung hình nên viết bằng C.
   may/anh.py tự biên dịch bằng gcc hoặc clang; máy không có thì dùng OpenCV, hình như nhau nhưng chậm hơn. */
#include <stdint.h>

/* ảnh BGR (c = 3) hoặc BGRA (c = 4) sang YUV420, chuẩn BT.709 dải hẹp; w và h chẵn */
void yuv709(const uint8_t *restrict s, int ss, int c, int w, int h, uint8_t *restrict Y, int ys,
            uint8_t *restrict U, uint8_t *restrict V, int cs) {
  static __thread int32_t b2[2048], g2[2048], r2[2048]; /* tổng màu của hai hàng, để lấy trung bình ô 2x2 */
  for (int y = 0; y < h; y += 2) {
    const uint8_t *p0 = s + (long)y * ss, *p1 = p0 + ss;
    uint8_t *y0 = Y + (long)y * ys, *y1 = y0 + ys;
    uint8_t *u = U + (long)(y / 2) * cs, *v = V + (long)(y / 2) * cs;
#define HANG(p, ra, gan, K)                                                          \
  for (int x = 0; x < w; x++) {                                                      \
    int B = p[K * x], G = p[K * x + 1], R = p[K * x + 2];                            \
    ra[x] = (11966 * R + 40254 * G + 4064 * B + 1048576 + 32768) >> 16;              \
    b2[x] gan B;                                                                     \
    g2[x] gan G;                                                                     \
    r2[x] gan R;                                                                     \
  }
    if (c == 3) {
      HANG(p0, y0, =, 3)
      HANG(p1, y1, +=, 3)
    } else {
      HANG(p0, y0, =, 4)
      HANG(p1, y1, +=, 4)
    }
    for (int x = 0; x < w / 2; x++) {
      int B = b2[2 * x] + b2[2 * x + 1], G = g2[2 * x] + g2[2 * x + 1], R = r2[2 * x] + r2[2 * x + 1];
      u[x] = (-6596 * R - 22189 * G + 28784 * B + 33554432 + 131072) >> 18;
      v[x] = (28784 * R - 26145 * G - 2639 * B + 33554432 + 131072) >> 18;
    }
  }
}

/* dán ảnh BGRA đã nhân sẵn độ trong lên ảnh BGR, a là độ rõ chung 0..255 */
void dan(const uint8_t *restrict s, int ss, int w, int h, uint8_t *restrict d, int ds, int a) {
  for (int y = 0; y < h; y++) {
    const uint8_t *p = s + (long)y * ss;
    uint8_t *q = d + (long)y * ds;
    for (int x = 0; x < w; x++) {
      int A = p[4 * x + 3];
      if (!A) continue;
      int k = 255 * 255 - A * a;
      for (int i = 0; i < 3; i++) {
        int v = (p[4 * x + i] * a * 255 + q[3 * x + i] * k + 32512) / 65025;
        q[3 * x + i] = v > 255 ? 255 : v;
      }
    }
  }
}
