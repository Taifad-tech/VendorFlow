import React, { useCallback, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import sidebarData from "./SidebarData";
//Simple bar
import SimpleBar from "simplebar-react";
// MetisMenu
import MetisMenu from "metismenujs";
import withRouter from "../../components/Common/withRouter";
import { Link } from "react-router-dom";
import { useAuth } from "../../store/auth";

//i18n
import { withTranslation } from "react-i18next";
const Sidebar = (props) => {
  const ref = useRef();
  const activateParentDropdown = useCallback((item) => {
    item.classList.add("active");
    const parent = item.parentElement;
    const parent2El = parent.childNodes[1];
    if (parent2El && parent2El.id !== "side-menu") {
      parent2El.classList.add("mm-show");
    }
    if (parent) {
      parent.classList.add("mm-active");
      const parent2 = parent.parentElement;
      if (parent2) {
        parent2.classList.add("mm-show"); // ul tag
        const parent3 = parent2.parentElement; // li tag
        if (parent3) {
          parent3.classList.add("mm-active"); // li
          parent3.childNodes[0].classList.add("mm-active"); //a
          const parent4 = parent3.parentElement; // ul
          if (parent4) {
            parent4.classList.add("mm-show"); // ul
            const parent5 = parent4.parentElement;
            if (parent5) {
              parent5.classList.add("mm-show"); // li
              parent5.childNodes[0].classList.add("mm-active"); // a tag
            }
          }
        }
      }
      scrollElement(item);
      return false;
    }
    scrollElement(item);
    return false;
  }, []);
  const removeActivation = (items) => {
    for (var i = 0; i < items.length; ++i) {
      var item = items[i];
      const parent = items[i].parentElement;
      if (item && item.classList.contains("active")) {
        item.classList.remove("active");
      }
      if (parent) {
        const parent2El =
          parent.childNodes && parent.childNodes.length && parent.childNodes[1]
            ? parent.childNodes[1]
            : null;
        if (parent2El && parent2El.id !== "side-menu") {
          parent2El.classList.remove("mm-show");
        }
        parent.classList.remove("mm-active");
        const parent2 = parent.parentElement;
        if (parent2) {
          parent2.classList.remove("mm-show");
          const parent3 = parent2.parentElement;
          if (parent3) {
            parent3.classList.remove("mm-active"); // li
            parent3.childNodes[0].classList.remove("mm-active");
            const parent4 = parent3.parentElement; // ul
            if (parent4) {
              parent4.classList.remove("mm-show"); // ul
              const parent5 = parent4.parentElement;
              if (parent5) {
                parent5.classList.remove("mm-show"); // li
                parent5.childNodes[0].classList.remove("mm-active"); // a tag
              }
            }
          }
        }
      }
    }
  };
  const activeMenu = useCallback(() => {
    const { pathname, state } = props.router.location;
    const fullPath = pathname;

    const ul = document.getElementById("side-menu-item");
    if (!ul) return;

    const items = ul.getElementsByTagName("a");
    removeActivation(items);

    const preferredNodeId =
      (state && state.nodeId) || sessionStorage.getItem("sidebar:lastNodeId");

    let firstMatch = null;
    let chosen = null;

    for (let i = 0; i < items.length; i++) {
      const a = items[i];
      if (!a.pathname) continue;
      if (a.pathname === fullPath) {
        if (!firstMatch) firstMatch = a;
        if (
          preferredNodeId &&
          a.dataset &&
          a.dataset.nodeId === preferredNodeId
        ) {
          chosen = a;
          break;
        }
      }
    }

    const matchingMenuItem = chosen || firstMatch;
    if (matchingMenuItem) activateParentDropdown(matchingMenuItem);
  }, [
    props.router.location.pathname,
    props.router.location.state,
    activateParentDropdown,
  ]);

  useEffect(() => {
    ref.current.recalculate();
  }, []);
  useEffect(() => {
    new MetisMenu("#side-menu-item");
    activeMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    activeMenu();
  }, [activeMenu]);
  function scrollElement(item) {
    if (item) {
      const currentPosition = item.offsetTop;
      if (currentPosition > window.innerHeight) {
        ref.current.getScrollElement().scrollTop = currentPosition - 300;
      }
    }
  }

  const { userRole } = useAuth();
  const [active, setActive] = React.useState(0);

  const filteredMenu = (sidebarData || []).filter((item) =>
    item.role?.includes(userRole)
  );

  // Keep active state in sync with current route (handles redirects, page reloads)
  useEffect(() => {
    const pathname = props.router.location?.pathname;
    if (!pathname) return;
    const match = (filteredMenu || []).find((item) => {
      if (item.url && item.url === pathname) return true;
      if (item.subItem) {
        return item.subItem.some((sub) => sub.link === pathname);
      }
      return false;
    });
    if (match && match.id !== active) {
      setActive(match.id);
    }
  }, [props.router.location?.pathname, filteredMenu, active]);

  return (
    <React.Fragment>
      <div className="vertical-menu">
        <SimpleBar className="h-100" ref={ref}>
          <div id="sidebar-menu">
            <ul className="metismenu list-unstyled" id="side-menu-item">
              {(filteredMenu || []).map((item, key) => {
                const Icon = item.icon;
                return (
                  <React.Fragment key={key}>
                    {item.isMainMenu ? (
                      <li className="menu-title">{props.t(item.label)}</li>
                    ) : (
                      <li
                        key={key}
                        style={{
                          background: active === item.id ? "#eff6ff" : "transparent",
                          margin: "12px 8px",
                          width: "92%",
                          borderRadius: "5px",
                          color: "black",
                          borderRight:
                            active === item.id
                              ? "3px solid #669feaff"
                              : "3px solid transparent",
                        }}
                        onClick={() => setActive(item.id)}
                      >
                        <Link
                          to={item.url ? item.url : "#"}
                          className={item.subItem ? "has-arrow" : ""}
                          data-node-id={`${item.id}-root`}
                          state={{ nodeId: `${item.id}-root` }}
                          onClick={() =>
                            sessionStorage.setItem(
                              "sidebar:lastNodeId",
                              `${item.id}-root`
                            )
                          }
                        >
                          {typeof Icon === "string" ? (
                            <i
                              className={Icon}
                              style={{
                                marginRight: "5px",
                                color: "black",
                              }}
                            />
                          ) : (
                            <Icon
                              style={{
                                marginRight: "5px",
                                color: "black",
                              }}
                            />
                          )}
                          <span style={{ color: "black" }}>
                            {props.t(item.label)}
                          </span>
                        </Link>
                        {item.subItem && (
                          <ul className="sub-menu">
                            {item.subItem.map((sub, subKey) => (
                              <li key={subKey}>
                                <Link
                                  to={sub.link}
                                  data-node-id={`${item.id}-${subKey}`}
                                  state={{ nodeId: `${item.id}-${subKey}` }}
                                  onClick={() =>
                                    sessionStorage.setItem(
                                      "sidebar:lastNodeId",
                                      `${item.id}-${subKey}`
                                    )
                                  }
                                >
                                  {props.t(sub.sublabel)}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    )}
                  </React.Fragment>
                );
              })}
            </ul>
          </div>
        </SimpleBar>
      </div>
    </React.Fragment>
  );
};
Sidebar.propTypes = {
  location: PropTypes.object,
  t: PropTypes.any,
};
export default withRouter(withTranslation()(Sidebar));
